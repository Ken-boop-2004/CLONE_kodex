const plugins = [];

try {
  // Only include the Reanimated plugin when the dependency is installed locally.
  // This keeps Jest and other tooling running even if native deps are missing in CI.
  // eslint-disable-next-line import/no-extraneous-dependencies, global-require
  plugins.push(require.resolve('react-native-reanimated/plugin'));
} catch {
  // Plugin is optional; continue without it in non-mobile environments.
}

module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins,
};
