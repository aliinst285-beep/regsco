import './globals.css';
import {Header,Footer} from '../components/Shell';
export const metadata={title:'REGSCO - Earthing & substation fittings',description:'HV/MV fittings, earthing and lightning protection since 1998'};
export default function L({children}){return(<html lang="en"><body><Header/>{children}<Footer/></body></html>)}
