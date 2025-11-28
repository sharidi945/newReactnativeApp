import { useState, useEffect } from ("react");

const LIMIT =10;
const [items,setItems]= useState([]);
const [page,setPage]= useState([1]);
const [loading,setLoading]=useState([false]);
const [refreshing,setRefreshing]=useState([false]);
const [hasMore,setHasMore] = useState([false]);
const idsSeenRef = useRef(newSet());

async function loadPage(PageToLoad =1,replace = false){
    if ((loading && !replace) || (refreshing && replace)) return;
   if(replace) setRefreshing(true); else setLoadingMore(true);


try {
     const params ={
        token,
        startDate: filterData.startDate,
        endDate :filterData.endDate,
        page: PageToLoad,
        size:LIMIT
     };
     const res = await dispatch(getPendingRc(params));

     const fetched = res.payload?.items ?? res.payload?.results ?? res.payload ?? [];

     if (replace){
        setItems(fetched);
        idsSeenRef.current = new Set(fetched.map(i=> i.id));

     }
     else{
        const newOnes = fetched.filter(i => !
        idsSeenRef.current.has(i.id));
        newOnes.forEach(i => idsSeenRef.current.add(i.id));
         setItems(prev =>[...prev,...newOnes]);
     }
     setPage(PageToLoad);

     const total = res.payload?.total ?? null;
     if (total != null){
         setHasMore(pageToLoad * LIMIT < total);
      } else{
        setHasMore(fetched.length === LIMIT);}

      } catch (err) {
        console.error('Pagination load error',err);

      } finally{
        setLoadingMore(false);
        setRefreshing(false);
      }
 }

 useEffect(()=> {
    loadPage(1,true);
     loadPage(1,true);

 },[filterData.startDate,filterData.endDate]);

 function handleLoadMore(){
    if (!hasMore|| loadingMore || refreshing)
        return;
    loadPage(page + 1, false);

 }

 function hnadleRefresh(){
    idsSeenRef.current = new Set();
    sethasMore(true);
    loadPage(1,true);
 }






