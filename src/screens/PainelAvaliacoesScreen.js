import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  filterBtn: {
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.08)',
    marginRight: 8,
  },

  filterBtnActive: {
    backgroundColor: theme.colors.primary,
  },

  filterText: {
    color: theme.colors.white,
    fontWeight: '700',
  },

  listArea: {
    paddingHorizontal: 16,
  },

  card: {
    backgroundColor: theme.colors.card,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: theme.colors.border,
    padding: 16,
    marginBottom: 12,
  },

  cardHeader: {
    flexDirection: 'row',
  },

  cardTitle: {
    color: theme.colors.white,
    fontSize: 22,
    fontWeight: '700',
  },

  cardDate: {
    color: '#78B6FF',
    marginTop: 6,
    fontWeight: '700',
  },

  cardStatusText: {
    color: '#A8BDDF',
    marginTop: 4,
  },

  actionsCol: {
    marginLeft: 10,
    justifyContent: 'space-between',
  },

  iconBtn: {
    padding: 6,
  },

  footerRow: {
    marginTop: 14,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  link: {
    color: '#8EC3FF',
    fontWeight: '700',
  },

  newBtn: {
    marginHorizontal: 16,
    marginTop: 10,
  },
});

export default styles;