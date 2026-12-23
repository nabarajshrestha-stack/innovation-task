 import SectionHeading from './SectionHeading'

 export default function About() {
   return (
     <section id="about" className="section">
       <div className="container">
         <SectionHeading
           eyebrow="About"
           title="Who we are"
           subtitle="Lorem ipsum dolor sit amet, consectetur adipiscing elit."
         />     
         <div className="about">
           <div className="text">
             <p>
               Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
               eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
               enim ad minim veniam, quis nostrud exercitation ullamco laboris.
             </p>
             <p>
               Duis aute irure dolor in reprehenderit in voluptate velit esse
               cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat
               cupidatat non proident, sunt in culpa qui officia deserunt.
             </p>
             <ul className="list">
               <li>Lorem ipsum dolor sit amet</li>
               <li>Consectetur adipiscing elit</li>
               <li>Sed do eiusmod tempor incididunt</li>
             </ul>
           </div>   
           <img className="photo" src="/photo.svg" alt="Simple placeholder photo" />
         </div>
       </div>
     </section>
   )
}