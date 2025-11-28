import React, { useEffect, useState, useRef } from 'react';
import { StyleSheet, Text, View, FlatList, RefreshControl } from 'react-native';
import { Colors } from '../../Theme';
import { getFontFamily } from '../../utils';
import { heightPercentageToDP as hp, widthPercentageToDP as wp } from 'react-native-responsive-screen';
import { icons } from '../../Assets';
import { AppIcon } from '../../components/AppIcon';
import RcButton from './RcButton';
import FilterDropdown from './filterDropdown';
import UploadRcModal from './uploadRcModal';
import { useDispatch, useSelector } from 'react-redux';
import { loginDataSelectors } from '../../Redux/Login/loginSlice';
import { getpendingRc } from '../../Redux/Payout/services';
import { payoutDataSelectors } from '../../Redux/Payout/payoutSlice';

const LIMIT = 10;

const PendingRc = () => {
  const [modal, setModal] = useState(false);
  const [items, setItems] = useState([]);
  const [page, setPage] = useState(1);
  const [loadingMore, setLoadingMore] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const idsSeenRef = useRef(new Set());

  const { token } = useSelector(loginDataSelectors.getData);
  const dispatch = useDispatch();

  const [filterData, setFilterData] = useState({
    startDate: '2025-01-01',
    endDate: '2025-10-30',
  });

  async function loadPage(pageToLoad = 1, replace = false) {
    if ((loadingMore && !replace) || (refreshing && replace)) return;

    if (replace) setRefreshing(true);
    else setLoadingMore(true);

    try {
      const params = {
        token,
        startDate: filterData.startDate,
        endDate: filterData.endDate,
        page: pageToLoad,
        size: LIMIT,
      };

      const res = await dispatch(getpendingRc(params));
      const fetched = res.payload?.items ?? res.payload?.results ?? res.payload ?? [];

      if (replace) {
        setItems(fetched);
        idsSeenRef.current = new Set(fetched.map(i => i.id));
      } else {
        const newOnes = fetched.filter(i => !idsSeenRef.current.has(i.id));
        newOnes.forEach(i => idsSeenRef.current.add(i.id));
        setItems(prev => [...prev, ...newOnes]);
      }

      setPage(pageToLoad);

      const total = res.payload?.total ?? null;
      if (total != null) {
        setHasMore(pageToLoad * LIMIT < total);
      } else {
        setHasMore(fetched.length === LIMIT);
      }
    } catch (err) {
      console.error('Pagination load error', err);
    } finally {
      setLoadingMore(false);
      setRefreshing(false);
    }
  }

  useEffect(() => {
    loadPage(1, true);
  }, [filterData.startDate, filterData.endDate]);

  const handleLoadMore = () => {
    if (!hasMore || loadingMore || refreshing) return;
    loadPage(page + 1, false);
  };

  const handleRefresh = () => {
    idsSeenRef.current = new Set();
    setHasMore(true);
    loadPage(1, true);
  };

  const onUpdateRC = () => {
    setModal(true);
  };

  const renderItem = ({ item }) => (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
      <CardSlice title={'Loan A/C Number'} value={item.loanNumber} />
      <CardSlice title={'Customer Name'} value={item.customerName} />
      <CardSlice title={'Disbursement Amount'} value={`₹ ${item.amount}`} />
      <CardSlice title={'Chassis Number'} value={item.chassisNumber} />
      <CardSlice title={'Vehicle Number'} value={item.vehicleNumber} />
      <CardSlice title={'Status'} isStatus={true} isRejected={item.isRejected} />
      <View style={{ marginTop: 11, width: '100%' }}>
        <RcButton btnTitle={'Update RC'} isforwardIcon={true} onPress={onUpdateRC} />
      </View>
    </View>
  );

  return (
    <View>
      <View style={styles.header}>
        <Text style={styles.headerText}>Pending RC ({items.length})</Text>
        <FilterDropdown />
      </View>

      <FlatList
        data={items}
        renderItem={renderItem}
        keyExtractor={(item) => item.id.toString()}
        onEndReached={handleLoadMore}
        onEndReachedThreshold={0.5}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />}
        ListFooterComponent={loadingMore && <Text style={{ textAlign: 'center', padding: 10 }}>Loading...</Text>}
      />

      <UploadRcModal modal={modal} setModal={setModal} />
    </View>
  );
};

export default PendingRc;

const CardSlice = ({ title, value, isStatus, isRejected }) => {
  return (
    <View style={styles.cardSlice}>
      <Text style={styles.cardTitile}>{title}</Text>
      {isStatus ? (
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
          <Text
            style={[
              styles.statusValue,
              isRejected ? styles.statusRejected : styles.statusPending,
            ]}
          >
            {isRejected ? 'RC Rejected' : 'RC Pending'}
          </Text>
          {isRejected && <AppIcon name={icons.grayHelpIcon} size={wp(3)} />}
        </View>
      ) : (
        <Text style={styles.cardValue}>{value}</Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 20,
  },
  headerText: {
    fontSize: wp(4),
    fontFamily: getFontFamily('medium'),
    color: Colors.primary,
  },
  cardContainer: {
    elevation: 10,
    borderColor: '#E5F1F1',
    borderWidth: 1,
    backgroundColor: 'white',
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderRadius: 18,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    marginBottom: 16,
  },
  cardSlice: {
    width: '50%',
    marginBottom: 12,
  },
  cardTitile: {
    fontSize: wp(3),
    fontFamily: getFontFamily('regular'),
    color: Colors.primary,
    marginBottom: 6,
  },
  cardValue: {
    fontSize: wp(3),
    fontFamily: getFontFamily('medium'),
    color: Colors.primary,
  },
  statusValue: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 5,
    marginRight: 5,
    width: '60%',
  },
  statusRejected: {
    backgroundColor: '#FA46161A',
    color: '#FA4616',
  },
  statusPending: {
    backgroundColor: '#FAC1161A',
    color: '#FAC116',
  },
});
