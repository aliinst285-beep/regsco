const W = {stroke:'#fff',strokeWidth:3,fill:'none',strokeLinecap:'round',strokeLinejoin:'round'};
const shapes = {
  clamp: <g {...W}><rect x="70" y="70" width="60" height="60" rx="8"/><path d="M20 100H70M130 100H180M100 70V30M100 130V170"/><circle cx="85" cy="85" r="4" fill="#f7941d" stroke="none"/><circle cx="115" cy="115" r="4" fill="#f7941d" stroke="none"/></g>,
  alu: <g {...W}><path d="M30 120H170M30 80H170"/><rect x="85" y="60" width="30" height="80" rx="6"/><path d="M100 60V30M100 140V170"/><circle cx="100" cy="100" r="5" fill="#f7941d" stroke="none"/></g>,
  cleat: <g {...W}><circle cx="75" cy="90" r="24"/><circle cx="125" cy="90" r="24"/><circle cx="100" cy="132" r="24"/><path d="M40 60C70 30 130 30 160 60"/><circle cx="100" cy="104" r="4" fill="#f7941d" stroke="none"/></g>,
  rod: <g {...W}><path d="M100 20V150M92 150H108L100 175Z"/><rect x="78" y="60" width="44" height="26" rx="6"/><path d="M122 73H170"/><path d="M60 120H140" strokeDasharray="4 8"/><circle cx="100" cy="73" r="4" fill="#f7941d" stroke="none"/></g>,
  weld: <g {...W}><path d="M70 150H130L120 100H80Z"/><path d="M100 96C80 70 120 60 100 30C130 55 135 80 100 96Z" stroke="#f7941d"/><path d="M60 170H140"/></g>,
  term: <g {...W}><path d="M100 170V90M100 90L60 40M100 90L100 30M100 90L140 40M70 170H130"/><circle cx="60" cy="40" r="5" fill="#f7941d" stroke="none"/><circle cx="100" cy="30" r="5" fill="#f7941d" stroke="none"/><circle cx="140" cy="40" r="5" fill="#f7941d" stroke="none"/></g>,
  cert: <g {...W}><rect x="40" y="40" width="120" height="100" rx="8"/><path d="M62 70H138M62 92H138M62 114H110"/><circle cx="140" cy="150" r="20" stroke="#f7941d"/><path d="M130 168L126 190L140 182L154 190L150 168" stroke="#f7941d"/></g>,
};
export const kinds = ['clamp','alu','cleat','rod','weld','term'];
export default function Art({kind='clamp',h=150}) {
  return (<div className="ph" style={{height:h}} aria-hidden="true"><svg viewBox="0 0 200 200" preserveAspectRatio="xMidYMid meet" className="art">{shapes[kind]}</svg></div>);
    }
