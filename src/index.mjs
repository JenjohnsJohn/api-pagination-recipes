export function page(rows,after=null,limit=20){
  if(!Number.isInteger(limit)||limit<1||limit>100)throw RangeError('limit');
  if(after!==null&&!Number.isSafeInteger(after))throw RangeError('cursor');
  if(rows.some((r,i)=>!Number.isSafeInteger(r.id)||(i&&rows[i-1].id>=r.id)))throw Error('order');
  const slice=rows.filter(r=>after===null||r.id>after).slice(0,limit+1);
  const items=slice.slice(0,limit);
  return {items,next:slice.length>limit?items.at(-1).id:null};
}
