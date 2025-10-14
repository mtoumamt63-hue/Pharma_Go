import { Colors } from '@/constants/colors';
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View, ViewStyle } from 'react-native';

interface ModernCardProps {
  children: React.ReactNode;
  style?: ViewStyle;
  onPress?: () => void;
  disabled?: boolean;
  shadow?: boolean;
}

interface ModernCardHeaderProps {
  title: string;
  subtitle?: string;
  icon?: keyof typeof Ionicons.glyphMap;
  iconColor?: string;
  rightElement?: React.ReactNode;
  style?: ViewStyle;
}

interface ModernCardContentProps {
  children: React.ReactNode;
  style?: ViewStyle;
}

interface ModernCardFooterProps {
  children: React.ReactNode;
  style?: ViewStyle;
}

export const ModernCard: React.FC<ModernCardProps> = ({ 
  children, 
  style, 
  onPress, 
  disabled = false,
  shadow = true 
}) => {
  const cardStyle = [
    styles.card,
    shadow && styles.cardShadow,
    disabled && styles.cardDisabled,
    style
  ];

  if (onPress) {
    return (
      <TouchableOpacity 
        style={cardStyle} 
        onPress={onPress}
        disabled={disabled}
        activeOpacity={0.7}
      >
        {children}
      </TouchableOpacity>
    );
  }

  return <View style={cardStyle}>{children}</View>;
};

export const ModernCardHeader: React.FC<ModernCardHeaderProps> = ({ 
  title, 
  subtitle, 
  icon, 
  iconColor = Colors.primary,
  rightElement,
  style 
}) => (
  <View style={[styles.header, style]}>
    <View style={styles.headerLeft}>
      {icon && (
        <View style={[styles.iconContainer, { backgroundColor: iconColor + '15' }]}>
          <Ionicons name={icon} size={20} color={iconColor} />
        </View>
      )}
      <View style={styles.headerText}>
        <Text style={styles.title}>{title}</Text>
        {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
      </View>
    </View>
    {rightElement && <View style={styles.headerRight}>{rightElement}</View>}
  </View>
);

export const ModernCardContent: React.FC<ModernCardContentProps> = ({ children, style }) => (
  <View style={[styles.content, style]}>{children}</View>
);

export const ModernCardFooter: React.FC<ModernCardFooterProps> = ({ children, style }) => (
  <View style={[styles.footer, style]}>{children}</View>
);

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.white,
    borderRadius: 16,
    marginBottom: 12,
    overflow: 'hidden',
  },
  cardShadow: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },
  cardDisabled: {
    opacity: 0.6,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    paddingBottom: 12,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  headerText: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: 2,
  },
  subtitle: {
    fontSize: 14,
    color: Colors.textSecondary,
  },
  headerRight: {
    marginLeft: 12,
  },
  content: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  footer: {
    padding: 16,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
  },
});
