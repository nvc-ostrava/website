# Usage:
#   make build    render content/*.md + src/ into dist/ (via Docker)
#   make serve    preview dist/ at http://localhost:8000
#   make deploy   build and commit dist/ to the gh-pages branch (no push)
#   make clean

RUN := docker compose run --rm --user $(shell id -u):$(shell id -g) site

.PHONY: build serve deploy clean

build:
	$(RUN) sh -c "npm ci --no-audit --no-fund --loglevel=error && node build.mjs"

serve: build
	python3 -m http.server 8000 --directory dist

deploy: build
	./deploy.sh

clean:
	rm -rf dist node_modules
