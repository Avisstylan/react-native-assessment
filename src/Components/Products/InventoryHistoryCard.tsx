
import React from 'react';
import {
  View,
  Text,
  Image,
  ImageSourcePropType,
  StyleSheet,
} from 'react-native';

import { minus, plus } from '../../../assets/assets';
import Scale from '../Common/Scale';

interface Props {
  status: string;
  updatedQty: number;
  prevQty: number;
  currentQty: number;
  date: string;
  time: string;
}

const InventoryHistoryCard: React.FC<Props> = ({
  status,
  updatedQty,
  prevQty,
  currentQty,
  date,
  time,
}) => {
  const isStockAdded = status === 'added';

  const statusImage: ImageSourcePropType = isStockAdded
    ? plus
    : minus;

  const statusColor = isStockAdded
    ? '#16A34A'
    : '#DC2626';

  const statusBackground = isStockAdded
    ? '#DCFCE7'
    : '#FEE2E2';

  const statusLabel = isStockAdded
    ? 'Stock Added'
    : 'Stock Removed';

  return (
    <View style={styles.container}>

      <View
        style={[
          styles.iconContainer,
          { backgroundColor: statusBackground },
        ]}
      >
        <Image
          source={statusImage}
          style={styles.statusIcon}
          resizeMode="contain"
        />
      </View>

      {/* Transaction Details */}
      <View style={styles.detailsContainer}>

        <Text style={styles.statusText}>
          {statusLabel}
        </Text>

        <Text
          style={[
            styles.updatedQtyText,
            { color: statusColor },
          ]}
        >
          {isStockAdded ? '+' : '-'}{updatedQty} Units
        </Text>

        <Text style={styles.quantityText}>
          Prev: {prevQty} {'→'} {currentQty}
        </Text>

      </View>

      {/* Date and Time */}
      <View style={styles.dateContainer}>
        <Text style={styles.dateText}>
          {date}
        </Text>

        <Text style={styles.timeText}>
          {time}
        </Text>
      </View>

    </View>
  );
};

const styles = StyleSheet.create({

  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: Scale(12),
    marginVertical: Scale(6),
    marginHorizontal: Scale(4),
    borderRadius: Scale(12),

    shadowColor: '#000000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.08,
    shadowRadius: 3,
    elevation: 2,
  },

  iconContainer: {
    width: Scale(42),
    height: Scale(42),
    borderRadius: Scale(12),
    alignItems: 'center',
    justifyContent: 'center',
  },

  statusIcon: {
    width: Scale(22),
    height: Scale(22),
  },

  detailsContainer: {
    flex: 1,
    marginLeft: Scale(12),
    justifyContent: 'center',
  },

  statusText: {
    color: '#171717',
    fontSize: Scale(14),
    fontWeight: '700',
  },

  updatedQtyText: {
    fontSize: Scale(14),
    fontWeight: '700',
    marginTop: Scale(4),
  },

  quantityText: {
    color: '#777777',
    fontSize: Scale(12),
    fontWeight: '400',
    marginTop: Scale(5),
  },

  dateContainer: {
    alignItems: 'flex-end',
    justifyContent: 'center',
    marginLeft: Scale(8),
  },

  dateText: {
    color: '#555555',
    fontSize: Scale(12),
    fontWeight: '500',
  },

  timeText: {
    color: '#999999',
    fontSize: Scale(11),
    fontWeight: '400',
    marginTop: Scale(5),
  },

});

export default InventoryHistoryCard;
