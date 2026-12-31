"""Subset the cover lettering from installed Source Serif 4 and Inter.

The exact outlines, optical sizes, kerning and weights stay in the typeface.
All other pages retain the full Latin faces. Serve the OFL notices alongside
these files. Run with fonttools[woff] from an authoring environment.
"""
from pathlib import Path
from tempfile import TemporaryDirectory
from argparse import ArgumentParser
import filecmp
import shutil
from fontTools import subset

root = Path(__file__).resolve().parents[2]
package = next(folder / 'node_modules' / '@fontsource-variable/source-serif-4'
               for folder in (root, *root.parents)
               if (folder / 'node_modules/@fontsource-variable/source-serif-4').is_dir())
inter = package.parent / 'inter'
for source, name in ((package, 'source-serif'), (inter, 'inter')):
    notice = root / 'public/licenses' / (name + '.txt')
    if not filecmp.cmp(source / 'LICENSE', notice, shallow=False):
        raise ValueError('Check the ' + name + ' notice before rebuilding the cover.')
parser = ArgumentParser()
parser.add_argument('--check', action='store_true')
args = parser.parse_args()
with TemporaryDirectory() as tmp:
    headings = ('Mechanical Mastery How machines First lessons Why shift gears? '
                'Why does the rail bend? What drives a piston? Set up the shot '
                'Start with calculus and physics Start at the conveyor Pick up an old skill')
    for style, face, glyphs in (
        ('normal', package / 'files/source-serif-4-latin-standard-normal.woff2', '--text=' + headings),
        ('italic', package / 'files/source-serif-4-latin-standard-italic.woff2', '--text=work.sht'),
        ('sans', inter / 'files/inter-latin-wght-normal.woff2',
         '--unicodes=U+0020-007E,U+00A0,U+00B7,U+2013-2014,U+2018-2019,U+201C-201D,U+2026')
    ):
        stem = 'cover-' + style + '.woff2'
        built = Path(tmp) / stem
        shipped = root / 'src/views' / stem
        subset.main([str(face),
                     glyphs, '--layout-features=kern,liga,clig,calt,ccmp,locl,mark,mkmk,tnum,pnum,zero',
                     '--flavor=woff2', '--name-IDs=*', '--output-file=' + str(built)])
        print(stem, built.stat().st_size, 'bytes')
        if args.check:
            if not filecmp.cmp(built, shipped, shallow=False):
                raise ValueError('Rebuild ' + stem + ' with the documented toolchain.')
        else:
            shutil.copyfile(built, shipped)
