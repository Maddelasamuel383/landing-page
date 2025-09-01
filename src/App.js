import {Component} from 'react'
import { RxPerson } from "react-icons/rx";
import { IoSearch,IoBagOutline} from "react-icons/io5";
import { MdInfoOutline , MdOutlineKeyboardArrowRight , MdOutlineKeyboardArrowLeft} from "react-icons/md";
import { IoMdHeart } from "react-icons/io";
import { TbReload } from "react-icons/tb";
import { GiHamburgerMenu } from "react-icons/gi";
import Slider from "react-slick";
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'
import Popup from 'reactjs-popup'
import 'reactjs-popup/dist/index.css'
import './App.css';

class App extends Component {

  render() {
    const settings = {
    dots: false,
    infinite: true,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    speed: 2000,
    autoplaySpeed: 2000,
    arrows : true,
  };



    return (
      <div className="App">
        <div className='navbars'>


         <div className='hamburger-menu'>
          <Popup
                  trigger={
                  <button type="button" className="trigger-button">
                     <GiHamburgerMenu />
                   </button>
                 }
                 position="bottom left"
                 >
                 {close => (
                  <div>
                    <p>Shop</p>
                    <p>Explore</p>
                    <p>About</p>
                    <p>Rewards</p>
                    <p>Contact</p>
                  <button
                   type="button"
                   className="trigger-button"
                   onClick={() => close()}
                   >
                   Close
                  </button>
                  </div>
                  )}
               </Popup>
               </div>

          <div>
            <p className="head-con">WHICH MANUKA IS FOR ME?</p>
          </div>
          <p className='nav-items'>Shop</p>
          <p className='nav-items'>Explore</p>
          <img src = "https://newzealandhoneyco.com/cdn/shop/files/new_zealand_honey_logo.svg?v=1746510803&width=300" alt = "" className='logo-img'/>
          <p className='nav-items'>About</p>
          <p className='nav-items'>Rewards</p>
          <p className='nav-items'>Contact</p>
          <div className='icons-con'>
            <div className='icon-wrapper'>
            <RxPerson className='profile'/>
            </div>
            <div className='icon-wrapper'>
            <IoSearch className='search'/>
            </div>
            <div className='cart'>
              <div className='icon-wrapper'>
            <IoBagOutline className='bag'/>
            <span className='badge'>0</span>
            </div>
            </div>
          </div>
        </div>

        <div className='product-info-con'>
          <div className='slider-container-con'>
            <div className = "slider-container">
          <Slider {...settings}>
            <div>
              <img src ='https://newzealandhoneyco.de/cdn/shop/files/Manuka-Honig-MGO-1130-Neuseeland_1.png?v=1708565465&width=800' alt = "" className='img-1'/>
            </div>
            <div>
              <img src = "https://newzealandhoneyco.com/cdn/shop/files/4._16_Drops_24_Product_page_Bundle_2000_x_2000_3de980f0-ff5a-4dc4-a104-13f0f3b568bd.png?v=1743981077&width=1680" alt = "" className='img-1'/>
            </div>
            <div>
             <img src = "https://newzealandhoneyco.com/cdn/shop/files/1-manuka-honey-web-24_-5.png?v=1743981124" alt = "" className='img-1'/>
            </div>
            <div>
             <img src ='https://newzealandhoneyco.com/cdn/shop/files/US_WEBSITE_SHOPIFY_IMAGES_2000x2000_08.jpg?v=1720141186&width=1600' alt = "" className='img-1'/>
            </div>
            <div>
              <img src ='https://newzealandhoneyco.com/cdn/shop/files/manuka-honey-umf24-500g-Spoon-655456.png?v=1743981077' alt = "" className='img-1'/>
            </div>
            <div>
             <img src = "https://hips.hearstapps.com/vader-prod.s3.amazonaws.com/1687791812-81SAjgXBlgL.jpg?crop=1xw:1.00xh;center,top&resize=980:*" alt = "" className='img-1'/>
           </div>
          </Slider>
          </div>

          <div className='img-grid'>
            <img src = "https://newzealandhoneyco.com/cdn/shop/files/manuka-honey-umf24-500g-Spoon-655456.png?v=1743981077" alt = "" className='pictures-grid'/>
            <img src = "https://hips.hearstapps.com/vader-prod.s3.amazonaws.com/1687791812-81SAjgXBlgL.jpg?crop=1xw:1.00xh;center,top&resize=980:*" alt = "" className='pictures-grid'/>
            <img src = "https://tse2.mm.bing.net/th/id/OIP.MocPtiozn7aA4ivM3g5JWQHaE8?pid=Api&P=0&h=180" alt = "" className='pictures-grid'/>
            <img src = "https://tse3.mm.bing.net/th/id/OIP.l8lndTRelsGQBnl68OluOgHaE8?pid=Api&P=0&h=180" alt = "" className='pictures-grid'/>
            <img src = "https://i.pinimg.com/originals/5f/ee/67/5fee67cc3c1d3ab72ba898f351bc0e81.jpg" alt = "" className='pictures-grid'/>
            <img src = "https://newzealandhoneyco.com/cdn/shop/files/1-manuka-honey-web-24_-1.png?v=1743981172&width=1600" alt = "" className='pictures-grid'/>
            <img src = "https://newzealandhoneyco.com/cdn/shop/files/1-manuka-honey-web-24_-3.png?v=1743981124&width=1600" alt = "" className='pictures-grid'/>
            
          </div>

          </div>
           
          <div className='details-con'>
             <h1>Manuka Honey</h1>
             <h1>UMF<sup>TM</sup> 24+</h1>
             <h1>MGO 1122+</h1>

             <div className="popup-container">

               <Popup
                  trigger={
                  <button type="button" className="trigger-button">
                     <div className='info-btn'>
                       <MdInfoOutline />
                       <p>What is UMF and MGO?</p>
                     </div>
                   </button>
                 }
                 position="bottom left"
                 >
                 {close => (
                  <div className='triggering-con'>
                  <div className='popup-content'>
                   <p><span className='heading-UMF'>UMF</span> is the strength and purity rating of Manuka honey.</p>
                   <div className="scale-num">
                    <p className='amber'>10+</p>
                    <p className='orange'>15+</p>
                    <p className='red'>20+</p>
                    <p className='purple'>24+</p>
                    <p className='blue'>26+</p>
                    <p className='green'>28+</p>
                    <p className='dark-blue'>30+</p>
                   </div>
                   <div className='num-line'>
                    <hr className='amber-line'/>
                    <hr className='orange-line'/>
                    <hr className='red-line'/>
                    <hr className='purple-line'/>
                    <hr className='blue-line'/>
                    <hr className='green-line'/>
                    <hr className='dark-blue-line'/>
                    <hr />
                   </div>
                   <p>The higher the number, the greater the potency and rarity of Manuka honey.</p>
                  </div>

                  <div className='popup-content'>
                   <p><span className='heading-UMF'>MGO</span> is the key natural compound that gives Manuka honey its special antibacterial strength.</p>
                   <div className="scale-num">
                    <p className='amber'>263+</p>
                    <p className='orange'>514+</p>
                    <p className='red'>829+</p>
                    <p className='purple'>1122+</p>
                    <p className='blue'>1282+</p>
                    <p className='green'>1450+</p>
                    <p className='dark-blue'>1620+</p>
                   </div>
                   <div className='num-line'>
                    <hr className='amber-line'/>
                    <hr className='orange-line'/>
                    <hr className='red-line'/>
                    <hr className='purple-line'/>
                    <hr className='blue-line'/>
                    <hr className='green-line'/>
                    <hr className='dark-blue-line'/>
                    <hr />
                   </div>
                   <p>The higher the number, the greater the antibacterial properties in the honey.</p>
                  </div>
                  <button
                   type="button"
                   className="trigger-button"
                   onClick={() => close()}
                   >
                   Close
                  </button>
                  </div>
                  )}
               </Popup>
             </div>

             <div className='detail'>
              <p>The Optimiser</p>
              <div className='logoss'>
                  <IoMdHeart />
                  <IoMdHeart />
                  <IoMdHeart />
                  <IoMdHeart />
                  <IoMdHeart />
                  <div className='space'>
                  825 Reviews
                  </div>
              </div>
             </div>

             <p>For those times in life when quality comes first. This pure <span className='heading-UMF'>UMF</span><sup>TM</sup> 24+ Manuka Honey is powerfully active, sourced from wild and rugged locations around Aotearoa New Zealand and great for almost all uses. it has a full, delicious flavour and your body will love you for it.</p>
             <div className='images-con'>
              <img src = "https://cdn.shopify.com/s/files/1/0605/8151/1358/t/2/assets/unique-manuka-factor_2048x.png?v=2973281949944181047" alt = "" className='symbols'/>
              <img src = "https://www.nongmoproject.org/wp-content/uploads/non-gmo-project-mark-watermarked-english.png" alt = "" className="symbols"/>
              <img src = "https://cdn.shopify.com/s/files/1/0078/3463/2307/files/Puriti-CERTIFICATIONS-RESIDUE_FREE_400x.jpg?v=1647556644" alt = "" className='symbols'/>
              <img src = "https://cdn.shopify.com/s/files/1/0729/2462/7289/files/Fianz_HALAL_Logo.pdf.jpg?v=1680824399" alt = "" className='symbols'/>
              <img src = "https://tse4.mm.bing.net/th/id/OIP.U4ZkH1rulhmGtBpiM3j2ugAAAA?pid=Api&P=0&h=180" alt = "" className='symbols'/>
              <img src = "https://tse1.mm.bing.net/th/id/OIP.trTdDWiZB0wMQJmmRNt7OgAAAA?pid=Api&P=0&h=180" alt = "" className='symbols'/>
             </div>

             <p className='down-con'>SIZE (SELECT ONE)</p>
             <p>Variant: 125g | 4.4oz</p>

             <div className="product-grid">
                <div className="product-item selected">
                  <img src="https://newzealandhoneyco.com/cdn/shop/files/manuka-honey-umf24-500g-Spoon-655456.png?v=1743981077" alt=""/>
               </div>
                <div className="product-item">
                  <img src="https://newzealandhoneyco.com/cdn/shop/files/manuka-honey-umf24-500g-Spoon-655456.png?v=1743981077" alt=""/>
               </div>
                <div className="product-item">
                  <img src="https://hips.hearstapps.com/vader-prod.s3.amazonaws.com/1687791812-81SAjgXBlgL.jpg?crop=1xw:1.00xh;center,top&resize=980:*" alt=""/>
               </div>
               <div className="product-item">
                 <img src="https://newzealandhoneyco.com/cdn/shop/files/4._16_Drops_24_Product_page_Bundle_2000_x_2000_3de980f0-ff5a-4dc4-a104-13f0f3b568bd.png?v=1743981077&width=1680" alt=""/>
                </div>
               <div className="product-item">
                  <img src="https://newzealandhoneyco.com/cdn/shop/files/1-manuka-honey-web-24_-5.png?v=1743981124" alt=""/>
               </div>
               <div className="product-item">
                 <img src="https://m.media-amazon.com/images/I/41lTjl1pjcL._AC_.jpg" alt=""/>
               </div>
                <div className="product-item">
                 <img src="https://m.media-amazon.com/images/I/71UROZnSIbL._SL1500_.jpg" alt=""/>
                </div>
             </div>

              <p>PAYMENT OPTIONS (SELECT ONE)</p>
              <div className='payment-amt-con'>
                <div className='payment-btns-con'>
                  <button className='button'>
                    <div className='btn-inner'>
                      <p>One Time <br />Purchase</p>
                      <p>$55.88 <br/> USD</p>
                    </div>
                  </button>
                  <button className='button extra'>
                    <div className='btn-inner'>
                      <p>Subscribe & Save <br />20%</p>
                      <p>$44.70 <br/> USD</p>
                    </div>
                  </button>
                </div>
                <div className='subscribtion'>
                  <TbReload className='reloda-icon'/>
                  <p>What is a Subscription?</p>
                </div>
              </div>
              
              <p>SELECT QUANTITY</p>
              <div className='cart-choose'>
                <div className='quantity-selector'>
                  <button className='button2'>
                    <div className='quantity-seles'>
                      <p>-</p>
                      <p>1</p>
                      <p>+</p>
                    </div>
                  </button>
                  <button className='button3'>
                    <div className='quantity-sele'>
                      <p>ADD TO CART</p>
                    </div>
                  </button>
                </div>
              </div>


              <div className='payment-amt-con2'>
                  <div className='bundle'>
                    <MdOutlineKeyboardArrowLeft />
                    <p>Beauty Bundle</p>
                    <MdOutlineKeyboardArrowRight />
                  </div>
                  <div className='bundle-content'>
                    <div className='item-1'>
                      <img src = "https://tse2.mm.bing.net/th/id/OIP.PFp0KIqhQm0mX1bKgajrLwHaHa?pid=Api&P=0&h=180" alt = "" className='last-imgs'/>
                      <p>UMF 20+</p>
                      <select className='select'>
                        <option>250g</option>
                      </select>
                    </div>
                    <p className='plus-sign'>+</p>
                  <div className='item-1'>
                      <img src = "https://tse2.mm.bing.net/th/id/OIP.JxLpAacAj-z-mzGTsrkwqQHaHa?pid=Api&P=0&h=180" alt = "" className='last-imgs'/>
                      <p>UMF 24+</p>
                      <select className='select'>
                        <option>250g</option>
                      </select>
                    </div>
                    <p className='plus-sign'>+</p>
                    <div className='item-1'>
                      <img src = "https://m.media-amazon.com/images/I/51Ik2CXTMrL._AC_SS450_.jpg" alt = "" className='last-imgs'/>
                      <p>Wodden <br/> Spoon</p>
                    </div>
                    <div className = "info">
                      <p><span className='span'> $478.75 USD </span> $430.88 USD <span className='span2'> save 10%</span></p>
                      <button className='button4'>
                        <div className='quantity-sele'>
                          <p>ADD BUNDLE TO CART</p>
                        </div>
                      </button>
                    </div>
                    </div>
              </div>

              <div className='bottom-con'>
                <img src = "https://tse1.mm.bing.net/th/id/OIP.Ovr4i26wgKGFk4n84tc6mwHaHa?pid=Api&P=0&h=180" alt = "" className='color'/>
                <p>Colorclub members earn upto <span className='number'>56</span> reward points when buy this item. Signup or login</p>
              </div>

              <div className='delivery-details-con'>
                <p>DELIVERY<br/> FREE DELIVERY ON ORDERS OVER $30</p>
                <p>ESTIMATED DELIVERY DATE: <br/> jun 9 - jun -13 to</p>
              </div>
              <hr className='line'/>

              <p>AFTER PAY <br/> or 4 interest-free payments of $13.97 with <span className='numbers'>$</span> after pay <MdInfoOutline /></p>
              <hr className='line'/>

                  <p>UMF<sup>TM</sup> scale</p>
                   <div className="scale-num">
                    <p >UMF<sup>TM</sup> 10+</p>
                    <p >UMF<sup>TM</sup> 15+</p>
                    <p >UMF<sup>TM</sup> 20+</p>
                    <p className='purple'>UMF<sup>TM</sup> 24+</p>
                    <p >UMF<sup>TM</sup> 26+</p>
                    <p >UMF<sup>TM</sup> 28+</p>
                    <p >UMF<sup>TM</sup> 30+</p>
                   </div>
                   <div className='num-linee'>
                    <hr className='amber-linee'/>
                    <hr className='orange-linee'/>
                    <hr className='red-linee'/>
                    <hr className='purple-linee'/>
                    <hr className='blue-linee'/>
                    <hr className='green-linee'/>
                    <hr className='dark-blue-linee'/>
                    </div>

                    
                    <img src = "https://i.shgcdn.com/036bed70-4f6d-498e-a019-4f3d0b253a1e/-/format/auto/-/preview/3000x3000/-/quality/lighter/" alt = "" className='last-image'/>

                    <div className='credentials-word'>
                      <p>CREDENTIALS</p>
                    </div>
                    <div className="image-content-grid">
                     <div className="grid-item">
                       <img src="https://cdn.shopify.com/s/files/1/0605/8151/1358/t/2/assets/unique-manuka-factor_2048x.png?v=2973281949944181047" alt="" className="grid-image" />
                       <div className="grid-content">

                         <p>UMF <br/> The UMF Grading System appraises natural markers found in manuka honey and assures purity and quality</p>
                       </div>
                     </div>
                     <div className="grid-item">
                      <img src="https://www.nongmoproject.org/wp-content/uploads/non-gmo-project-mark-watermarked-english.png" alt="" className="grid-image" />
                      <div className="grid-content">
                        
                        <p>Non -GMO <br/> Our honey is certified and in compliance with the Non-GMO Project Standard.</p>
                     </div>
                     </div>
                     <div className="grid-item">
                       <img src="https://cdn.shopify.com/s/files/1/0078/3463/2307/files/Puriti-CERTIFICATIONS-RESIDUE_FREE_400x.jpg?v=1647556644" alt="" className="grid-image" />
                       <div className="grid-content">
                         
                         <p>Glyphosate free <br/> Every batch of our honey is tested in independent laboratories to ensure it is glyphosate free.</p>
                       </div>
                     </div>
                     <div className="grid-item">
                      <img src="https://cdn.shopify.com/s/files/1/0729/2462/7289/files/Fianz_HALAL_Logo.pdf.jpg?v=1680824399" alt="" className="grid-image" />
                      <div className="grid-content">
                        
                        <p>Halal <br/> Certified by FIANZ, The federation of islamic Associations of New Zealand (inc)</p>
                     </div>
                     </div>
                     <div className="grid-item">
                       <img src="https://tse4.mm.bing.net/th/id/OIP.U4ZkH1rulhmGtBpiM3j2ugAAAA?pid=Api&P=0&h=180" alt="" className="grid-image" />
                       <div className="grid-content">
                         
                         <p>Fernm <br/> ark We are Fernmark accredited and approved by the NZ Government as a trusted exporter</p>
                       </div>
                     </div>
                     <div className="grid-item">
                      <img src="https://tse1.mm.bing.net/th/id/OIP.trTdDWiZB0wMQJmmRNt7OgAAAA?pid=Api&P=0&h=180" alt="" className="grid-image" />
                      <div className="grid-content">
                        
                        <p>MGO <br/> Certified Our Independent certification shoes you the exact MGO levels in our manuka honey</p>
                     </div>
                     </div>
                   </div>

                    <div className='last-btn-con'>
                   <button className='last-btn'>FIND OUT MORE</button>
                   </div>

          </div>
        </div>

      </div>
    )
  }
}

export default App;
