/*
  Group Objects By Property
    Input:
    [
      {name:"John",dept:"IT"},
      {name:"Sam",dept:"HR"},
      {name:"Alex",dept:"IT"}
    ]
    Output : {IT:[John,Alex],HR:[Sam]}
*/

let input = [
      {name:"John",dept:"IT"},
      {name:"Sam",dept:"HR"},
      {name:"Alex",dept:"IT"}
    ]
function groupData(data){
  return data.reduce((acc,curr) => {
    if(!acc[curr.dept]){
      acc[curr.dept] = [] ;
    };
    acc[curr.dept].push(curr.name);
    return acc;
  },{}) 
};
