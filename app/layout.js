import{Cinzel,Cinzel_Decorative,Montserrat}from"next/font/google";import"./globals.css";
import Header from"@/components/ui/Header";import Footer from"@/components/ui/Footer";import{biz,img,photos}from"@/lib/data";
const serif=Cinzel({subsets:["latin"],weight:["400","500","600","700"],variable:"--serif"});
const script=Cinzel_Decorative({subsets:["latin"],weight:["400","700"],variable:"--script"});
const sans=Montserrat({subsets:["latin"],variable:"--sans"});
const description="Event planner in Atlanta, GA for corporate events, weddings, private parties and professional event management.";
export const metadata={metadataBase:new URL(biz.url),title:{default:"Event Planner in Atlanta GA | Paul Fenlon Holdings",template:"%s | Paul Fenlon Holdings"},description,
keywords:["Event Planner in Atlanta GA","Event Planning Services Atlanta","Corporate Event Planning","Wedding and Private Event Planning","Professional Event Management Atlanta"],
openGraph:{siteName:biz.name,type:"website",locale:"en_US",images:[img(photos.hero)]}};
export default function Layout({children}){const ld={"@context":"https://schema.org","@type":"LocalBusiness",name:biz.name,url:biz.url,email:biz.email,telephone:biz.tel,
address:{"@type":"PostalAddress",streetAddress:biz.street,addressLocality:"Atlanta",addressRegion:"GA",postalCode:"30331",addressCountry:"US"}};
return <html lang="en" className={`${serif.variable} ${script.variable} ${sans.variable}`}><body><Header/><main>{children}</main><Footer/>
<script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(ld)}}/></body></html>}
