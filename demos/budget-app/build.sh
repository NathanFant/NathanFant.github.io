#!/usr/bin/env bash
# Rebuilds public/demo/budget-app from the budget app's own frontend plus fakeServer.ts.
# The budget app itself is only read. Usage: demos/budget-app/build.sh [path to BudgetApp]
set -euo pipefail
here=$(cd "$(dirname "$0")" && pwd)
app=${1:-$HOME/budget/BudgetApp}
out=$here/../../public/demo/budget-app
work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT

cp -r "$app/src" "$app/public" "$app/index.html" "$app/package.json" "$app/tsconfig.json" "$work/"
ln -s "$app/node_modules" "$work/node_modules"
mkdir "$work/src/demo" && cp "$here/fakeServer.ts" "$work/src/demo/"
python3 - "$work" <<'PY'
import pathlib, sys
root = pathlib.Path(sys.argv[1])
def edit(path, old, new):
    file = root / path; text = file.read_text()
    assert text.count(old) >= 1, f"{path}: {old!r} not found"
    file.write_text(text.replace(old, new))
main = root / "src/main.tsx"; main.write_text("import './demo/fakeServer';\n" + main.read_text())
edit("src/components/AskPanel.tsx", "What do we still owe on the BMW?", "How long will our money last?")
edit("src/hooks/usePlaidLink.ts", "'Plaid Link could not be loaded'", "'This demo is not connected to a bank.'")
edit("index.html", "<title>Budget Dashboard</title>", '<title>Budget Dashboard demo</title>\n    <meta name="robots" content="noindex" />')
css = root / "src/printout/printout.css"  # the app clips its top box on narrow phones
css.write_text(css.read_text() + "\n.po-hero > * { min-width: 0; }\n")
(root / "src/plaidScript.ts").write_text("export const loadPlaidScript = () => Promise.reject(new Error('demo'));\n")
PY
grep -q "loadPlaidScript" "$app/src/plaidScript.ts"
cd "$work"
cat > vite.config.mjs <<'JS'
import react from '@vitejs/plugin-react';
export default { base: '/demo/budget-app/', plugins: [react()], build: { sourcemap: false } };
JS
./node_modules/.bin/tsc --noEmit -p . 2>&1 | grep -v '\.test\.' | grep 'src/demo' && exit 1
./node_modules/.bin/vite build --config vite.config.mjs --logLevel warn
rm -rf "$out" && mkdir -p "$out" && cp -r dist/. "$out/"
echo "built $(du -sh "$out" | cut -f1)"
