import { StyleSheet, Text, View } from 'react-native';

import { useAppTheme } from '@/theme/useAppTheme';

type InfoBoxType = 'info' | 'warning';

type InfoBoxProps = {
  title?: string;
  message: string;
  type?: InfoBoxType;
};

export function InfoBox({ title, message, type = 'info' }: InfoBoxProps) {
  const { colors, colorScheme } = useAppTheme();

  const isWarning = type === 'warning';
  const borderColor = isWarning
    ? colorScheme === 'dark'
      ? '#E6A23C'
      : '#D48806'
    : `${colors.primary}44`;
  const backgroundColor = isWarning
    ? colorScheme === 'dark'
      ? '#2A2210'
      : '#FFF8E6'
    : `${colors.primary}12`;

  return (
    <View style={[styles.box, { borderColor, backgroundColor }]}>
      {title ? (
        <Text
          style={[
            styles.title,
            { color: isWarning ? (colorScheme === 'dark' ? '#F5C842' : '#AD6800') : colors.primary },
          ]}
        >
          {title}
        </Text>
      ) : null}
      <Text style={[styles.message, { color: colors.text }]}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    borderRadius: 12,
    borderWidth: 1,
    padding: 14,
    marginTop: 8,
  },
  title: {
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 6,
  },
  message: {
    fontSize: 14,
    lineHeight: 21,
    opacity: 0.9,
  },
});
