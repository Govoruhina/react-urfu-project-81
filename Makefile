.PHONY: install build typecheck lint lint-fix test test-coverage

install:
	npm ci

build:
	npm run build

typecheck:
	npm run typecheck

lint:
	npm run lint

lint-fix:
	npm run lint-fix

test:
	npm test

test-coverage:
	npm run test-coverage