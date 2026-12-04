.PHONY: deploy check

check:
	@test -f frontend/package.json
	@test -f docs/SKILL.md
	@cd frontend && npx tsc --noEmit
	@echo "OK"

deploy:
	cd frontend && npm ci && npm run build
	wrangler pages deploy frontend/out --project-name=kramly --branch=main --force
