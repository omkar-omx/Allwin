import firebaseRulesPlugin from '@firebase/eslint-plugin-security-rules';

export default [
  {
    ignores: ['dist/**/*', 'node_modules/**/*', 'vendors/**/*', 'admin/**/*', 'assets/**/*'],
  },
  firebaseRulesPlugin.configs['flat/recommended'],
];
