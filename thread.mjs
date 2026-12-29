// One continuous spline. Each scene supplies two cubic segments in a 600 × 600 art space.
const scores = {
  prologue: [-20,503,230,496,50,341,280,351,555,370,592,154,475,76],
  origins: [90,550,308,541,302,495,316,323,330,138,330,57,531,39],
  venice: [-20,410,489,488,43,207,349,192,685,180,208,545,610,493],
  concert: [60,402,36,13,559,130,491,308,410,538,99,433,133,277],
  career: [12,423,110,220,210,306,325,213,396,158,433,113,558,106],
  opera: [36,511,148,477,47,50,278,70,578,95,419,459,596,533],
  seasons: [-12,285,107,198,200,288,290,300,416,322,460,351,618,259],
  anna: [10,467,196,437,164,92,370,83,502,78,519,252,401,324],
  legacy: [-20,395,300,466,471,103,236,163,74,210,306,534,620,148],
  ferrara: [0,151,121,360,232,442,338,436,451,430,503,338,609,92],
  return: [0,319,128,312,237,326,302,320,417,324,489,310,604,325],
  rediscovery: [4,430,239,489,403,363,351,204,296,45,65,191,594,426],
  epilogue: [0,339,180,339,200,270,300,304,415,343,440,339,610,339]
};
const mix = (a,b,t) => a+(b-a)*t;
export function createThread() {
  const svg=document.querySelector('.life-thread');
  const line=svg.querySelector('path');
  const cursor=svg.querySelector('circle');
  return (geometry,y,vh,still)=>{
    const at=y+vh*.46;
    const i=Math.max(0,geometry.filter(g=>g.top<=at).length-1);
    const here=geometry[i],next=geometry[i+1]||here;
    const t=Math.max(0,Math.min(1,(at-next.top)/vh+.5));
    const k=t*t*(3-2*t);
    if(still) return;
    const points=scores[here.id].map((v,j)=>mix(v,scores[next.id][j],k));
    const progress=Math.max(0,Math.min(1,(at-here.top)/here.height));
    const broken=here.id==='return'?progress:here.id==='rediscovery'?1-progress:0;
    const gap=Math.min(.48,broken*.72);
    line.setAttribute('d','M'+points.slice(0,2).join(' ')+' C'+points.slice(2).join(' '));
    line.setAttribute('stroke-dasharray',[.5-gap,gap*2,.5-gap,1].join(' '));
    // The bead reverses on alternate chapters so the handoff stays continuous.
    const distance=i%2?1-progress:progress;
    const point=line.getPointAtLength(distance*line.getTotalLength());
    cursor.setAttribute('cx',point.x);
    cursor.setAttribute('cy',point.y);
    cursor.style.opacity=Math.abs(distance-.5)<gap?'0':'1';
    svg.dataset.chapter=here.id;
  };
}
