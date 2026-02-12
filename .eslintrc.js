module.exports = {
  root: true,
  extends: '@react-native',
  rules: {
    'no-use-before-define': 0,
    'no-restricted-imports': [
      'error',
      {
        paths: [
          {
            name: 'react',
            importNames: ['default'],
            message: "Import named exports from 'react' instead.",
          },
          {
            name: 'react-native',
            importNames: ['SafeAreaView'],
            message:
              "Use the SafeAreaView from 'react-native-safe-area-context' instead.",
          },
          {
            name: 'react-native',
            importNames: ['StyleSheet'],
            message:
              "Use the StyleSheet from 'react-native-unistyles' instead.",
          },
          {
            name: 'react-native',
            importNames: ['Button', 'TextInput'],
            message: "Use the custom wrapper component from '@components'.",
          },
        ],
      },
    ],
  },
};
