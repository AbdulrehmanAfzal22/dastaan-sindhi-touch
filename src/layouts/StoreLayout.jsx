import StoreMotion from '../components/StoreMotion';
import AnnouncementStrip from '../components/AnnouncementStrip';
import {Outlet,useLocation} from 'react-router-dom';
import {getStoreRouteMetadata} from '../config/routeMetadata';
import {usePageMetadata} from '../hooks/usePageMetadata';
import LuxuryHeader from '../components/LuxuryHeader';
import LuxuryFooter from '../components/LuxuryFooter';
import './StoreLayout.css';
export default function StoreLayout(){
	const location=useLocation();
	const home=location.pathname==='/';
	const metadata=getStoreRouteMetadata(location.pathname,location.search);
	usePageMetadata(metadata);

	return <>
		<a className="skip-link" href="#main">Skip to content</a>
		<StoreMotion/><AnnouncementStrip/>
		<LuxuryHeader home={home}/>
		<main id="main" tabIndex="-1"><Outlet/></main>
		<LuxuryFooter/>
	</>;
}
