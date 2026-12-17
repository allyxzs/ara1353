.PHONY: build test demo grafico serve assets check clean

build:
	./bin/ara1353 --version

test:
	node --test tests/*.test.ts

demo:
	./bin/ara1353 demo

grafico:
	./bin/ara1353 grafico assets/grafico.svg

serve:
	./bin/ara1353 serve

assets:
	python3 tools/make_assets.py

check: test
	./bin/ara1353 grafico /tmp/ara1353-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1353-grafico-check.svg
	./bin/ara1353 demo > /dev/null
	./bin/ara1353 explore exemplo/dancas.json > /dev/null

clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
