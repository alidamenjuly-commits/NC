const PHONE='';
const groups={sofas:'Sofas|كنبات',beds:'Beds|أسرّة',corners:'Corner sofas|كنبات زاوية',chairs:'Armchairs|كراسي مريحة'};
const catalog=[
['dune','sofas','Dune|ديون',240,96],
['linen','sofas','Linen|لينن',224,92],
['haven','beds','Haven|هافن',180,210],
['cloud','beds','Cloud|كلاود',200,215],
['rest','beds','Rest|ريست',190,215],
['loft','corners','Loft|لوفت',290,172],
['luna','corners','Luna|لونا',310,180],
['arc','chairs','Arc|آرك',85,82],
['noir','chairs','Noir|نوار',90,86]
].map(([id,group,name,w,h])=>({id,group,name,w,h,img:'media/'+group+'/'+id+'.webp'}));
