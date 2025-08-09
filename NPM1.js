const GG=require('lodash')
const items=[1,[2,[3,[4,[5,[6]]]]]]
const newItems=GG.flattenDeep(items)
console.log(newItems)
