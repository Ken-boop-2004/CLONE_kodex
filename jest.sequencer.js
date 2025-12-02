class SimpleSequencer {
  sort(tests) {
    return tests.sort((a, b) => a.path.localeCompare(b.path));
  }

  cacheKey(tests) {
    return tests.map((test) => test.path).join(':');
  }

  cacheResults(tests, results) {
    return results;
  }
}

module.exports = SimpleSequencer;

