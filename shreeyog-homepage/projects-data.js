/* ==========================================================



   SHREEYOG BUILDERS — PROJECT DATA REPOSITORY



   ==========================================================



   Unified data structure for all Shreeyog Builders projects.



   Categories supported: 'ongoing', 'completed', 'upcoming'



   ========================================================== */







const ALL_PROJECTS = [



  // ----------------------------------------------------------



  // COMPLETED PROJECTS (9 Verified Delivered Developments)



  // ----------------------------------------------------------



  {



    id: 'shree-vishwa',



    name: 'ShreeVishwa',



    category: 'completed',



    logo: 'images/projects/logos/shree-vishwa-logo.png',



    image: 'images/projects/shree-vishwa.jpg',



    shortDescription: 'Completed residential landmark by Shreeyog Builders and Land Developers.',



    location: 'Nashik, Maharashtra',



    brochure: 'projects/vishwa-brochure/brochure.pdf',



    projectDetailsUrl: 'projects/vishwa-brochure/shree-vishwa.html'



  },



  {



    id: 'shree-samruddhi-park',



    name: 'ShreeSamruddhi Park',



    category: 'completed',



    image: 'images/projects/shree-samruddhi-park.jpg',



    logo: 'images/projects/logos/shree-samruddhi-park-logo.png',



    shortDescription: 'Completed residential development by Shreeyog Builders and Land Developers.',



    location: 'Nashik, Maharashtra',



    brochure: 'projects/samruddhi-park/brochure.pdf',



    projectDetailsUrl: 'projects/samruddhi-park/samruddhi-park.html'



  },



  {



    id: 'shree-neelkanth',



    name: 'ShreeNeelkanth',



    category: 'completed',



    image: 'images/projects/shree-neelkanth.jpg',



    logo: 'images/projects/logos/shree-neelkanth-logo.png',



    shortDescription: 'Completed residential landmark by Shreeyog Builders and Land Developers.',



    location: 'Nashik, Maharashtra',



    brochure: 'projects/neelkanth-brochure/brochure.pdf',



    projectDetailsUrl: 'projects/neelkanth-brochure/shree-neelkanth.html'



  },



  {



    id: 'shree-padma',



    name: 'ShreePadma',



    category: 'completed',



    image: 'images/projects/shree-padma.jpg?v=2',



    shortDescription: 'Completed residential development by Shreeyog Builders and Land Developers.',



    location: 'Nashik, Maharashtra',



    brochure: 'projects/shree-padma/brochure.pdf',



    projectDetailsUrl: 'projects/shree-padma/shree-padma.html'



  },



  {

    id: 'shree-anant',

    name: 'ShreeAnant',

    category: 'completed',

    image: 'images/projects/shree-anant.jpg',

    logo: 'images/projects/logos/shree-anant-logo.png',

    shortDescription: 'Completed residential landmark by Shreeyog Builders and Land Developers.',

    location: 'Nashik, Maharashtra',

    brochure: 'projects/anant-brochure/brochure.pdf',

    projectDetailsUrl: 'projects/anant-brochure/shree-anant.html'

  },

  {

    id: 'shree-niwas',

    name: 'ShreeNiwas',

    category: 'completed',

    image: 'images/projects/shree-niwas.jpg',

    logo: 'images/projects/logos/shree-niwas-logo.png',

    shortDescription: 'Completed residential landmark by Shreeyog Builders and Land Developers.',

    location: 'Nashik, Maharashtra',

    brochure: 'projects/niwas-brochure/brochure.pdf',

    projectDetailsUrl: 'projects/niwas-brochure/shree-niwas.html'

  },



  {



    id: 'shree-nath-enclave',

    name: 'ShreeNath Enclave',

    category: 'completed',

    logo: 'images/projects/logos/shree-nath-enclave-logo.png',

    image: 'images/projects/shree-nath-enclave.jpg',

    shortDescription: 'Premium commercial and office spaces by Shreeyog Builders and Land Developers.',

    location: 'Behind Archit Centre, Mumbai Naka, Nashik',

    brochure: 'projects/shree-nath-enclave/brochure.pdf',

    projectDetailsUrl: 'projects/shree-nath-enclave/shree-nath-enclave.html'



  },



  {
    id: 'shree-navshakti',
    name: 'ShreeNavshakti',
    category: 'completed',
    logo: 'images/projects/logos/shree-navshakti-logo.png',
    image: 'images/projects/shree-navshakti.jpg',
    shortDescription: 'Completed 2 & 3 BHK luxurious residences at Navshakti Chowk, Bhabha Nagar, Nashik by Shreeyog Builders.',
    location: 'Navshakti Chowk, Bhabha Nagar, Nashik',
    brochure: 'projects/shree-navashakti/brochure.pdf',
    projectDetailsUrl: 'projects/shree-navashakti/shree-navashakti.html'
  },

  {
    id: 'shree-kala',
    name: 'ShreeKala',
    category: 'completed',
    logo: 'images/projects/logos/shree-kala-logo.png',
    image: 'images/projects/shree-kala.jpg',
    shortDescription: 'Completed 2 BHK luxurious residences at Shree Ram Chowk, Ekta Colony, Rane Nagar, Nashik by Shreeyog Builders.',
    location: 'Rane Nagar, Nashik',
    brochure: 'projects/shree-kala/brochure.pdf',
    projectDetailsUrl: 'projects/shree-kala/shree-kala.html'
  },

  {
    id: 'shree-nakshatra',
    name: 'ShreeNakshatra',
    category: 'completed',
    logo: 'images/projects/logos/shree-nakshatra-logo.png',
    image: 'images/projects/shree-nakshatra.jpg',
    shortDescription: 'Completed 2 BHK premium residences near IT Park, Takali Road, Bhabha Nagar, Nashik by Shreeyog Builders.',
    location: 'Takali Road, Nashik',
    brochure: 'projects/shree-nakshatra/brochure.pdf',
    projectDetailsUrl: 'projects/shree-nakshatra/shree-nakshatra.html'
  },

  {
    id: 'shree-vrundavan',
    name: 'ShreeVrundavan',
    category: 'completed',
    logo: 'images/projects/logos/shree-vrundavan-logo.png',
    image: 'images/projects/shree-vrundavan.jpg',
    shortDescription: 'Completed 2 & 3 BHK premium residences at Shreejay Nagar, Behind HDFC Bank, Indira Nagar, Nashik by Shreeyog Builders.',
    location: 'Indira Nagar, Nashik',
    brochure: 'projects/shree-vrundavan/brochure.pdf',
    projectDetailsUrl: 'projects/shree-vrundavan/shree-vrundavan.html'
  },

  {
    id: 'shree-vithal-park',
    name: 'ShreeVithalPark',
    category: 'completed',
    logo: 'images/projects/logos/shree-vithal-park-logo.png',
    image: 'images/projects/shree-vithal-park.jpg',
    shortDescription: 'Completed 2 & 3 BHK luxurious residences near Charvak Chowk, Indira Nagar, Off Mumbai-Agra Highway, Nashik by Shreeyog Builders.',
    location: 'Indira Nagar, Nashik',
    brochure: 'projects/shree-vithal-park/brochure.pdf',
    projectDetailsUrl: 'projects/shree-vithal-park/shree-vithal-park.html'
  },

  {
    id: 'shree-shakuntal',
    name: 'ShreeShakuntal',
    category: 'completed',
    logo: 'images/projects/logos/shree-shakuntal-logo.png',
    image: 'images/projects/shree-shakuntal.jpg',
    shortDescription: 'Completed 1 & 2 BHK premium residences near Saraf Lawn, Indira Nagar, Off Mumbai-Agra Highway, Nashik by Shreeyog Builders.',
    location: 'Indira Nagar, Nashik',
    brochure: 'projects/shree-shakuntal/brochure.pdf',
    projectDetailsUrl: 'projects/shree-shakuntal/shree-shakuntal.html'
  },

  {
    id: 'shree-niketan',
    name: 'ShreeNiketan',
    category: 'completed',
    logo: 'images/projects/logos/shree-niketan-logo.png',
    image: 'images/projects/shree-niketan.jpg',
    shortDescription: 'Completed 2 BHK luxury homes and commercial retail shops at Gulmohar Colony, DGP Nagar Road, Kamatwada, Nashik by Shreeyog Builders.',
    location: 'Kamatwada, Nashik',
    brochure: 'projects/shree-niketan/brochure.pdf',
    projectDetailsUrl: 'projects/shree-niketan/shree-niketan.html'
  },

  {
    id: 'shree-chintamani',
    name: 'Shree Chintamani',
    category: 'completed',
    logo: 'images/projects/logos/shree-chintamani-logo.png',
    image: 'images/projects/shree-chintamani.jpg',
    shortDescription: 'Completed 2 & 3 BHK luxurious apartments at Datta Chowk, Near Nirmala Convent, Gangapur Road, Nashik by Shreeyog Builders.',
    location: 'Gangapur Road, Nashik',
    brochure: 'projects/shree-chintamani/brochure.pdf',
    projectDetailsUrl: 'projects/shree-chintamani/shree-chintamani.html'
  },

  {
    id: 'shree-samarth',
    name: 'Shree Samarth',
    category: 'completed',
    logo: 'images/projects/logos/shree-samarth-logo.png',
    image: 'images/projects/shree-samarth.jpg',
    shortDescription: 'Completed 2 & 3 BHK luxurious apartments at Indira Nagar Annex, Near LIC Colony, Nashik by Shreeyog Builders. RERA Reg. P51600000748.',
    location: 'Indira Nagar Annex, Nashik',
    brochure: 'projects/shree-samarth/brochure.pdf',
    projectDetailsUrl: 'projects/shree-samarth/shree-samarth.html'
  },

  {
    id: 'shree-vinayak',
    name: 'Shree Vinayak',
    category: 'completed',
    logo: 'images/projects/logos/shree-vinayak-logo.png',
    image: 'images/projects/shree-vinayak.jpg',
    shortDescription: 'Completed 2 & 3 BHK premium apartments behind Hotel Tapasvi, Indira Nagar, Nashik by Shreeyog Builders. Ground stilt parking, passenger elevator, and Sanskar Mandir.',
    location: 'Indira Nagar, Nashik',
    brochure: 'projects/shree-vinayak/brochure.pdf',
    projectDetailsUrl: 'projects/shree-vinayak/shree-vinayak.html'
  },

  {
    id: 'shree-nisarg',
    name: 'Shree Nisarg',
    category: 'completed',
    logo: 'images/projects/logos/shree-nisarg-logo.png',
    image: 'images/projects/shree-nisarg.jpg',
    shortDescription: 'Completed 2 & 3 BHK luxurious flats near Nirmala Convent School, Gangapur Road, Nashik by Shreeyog Builders. Ground stilt parking, passenger elevators, landscaped garden and walking path.',
    location: 'Gangapur Road, Nashik',
    brochure: 'projects/shree-nisarg/brochure.pdf',
    projectDetailsUrl: 'projects/shree-nisarg/shree-nisarg.html'
  },





  {



    id: 'shree-swarup',



    name: 'ShreeSwarup',



    category: 'completed',



    image: 'images/projects/shree-swarup.jpg',



    shortDescription: 'Completed residential landmark by Shreeyog Builders and Land Developers.',



    location: 'Nashik, Maharashtra',



    brochure: '',



    projectDetailsUrl: 'projects/completed/#shree-swarup'



  }







,



  // ----------------------------------------------------------

  // ONGOING PROJECTS (6 Verified Developments)

  // ----------------------------------------------------------

  {

    id: 'shree-safalya',

    name: 'ShreeSafalya',

    category: 'ongoing',

    image: 'images/projects/shree-safalya.jpg',

    logo: 'images/projects/logos/shree-safalya-logo.png',

    shortDescription: 'Ongoing residential development by Shreeyog Builders and Land Developers.',

    location: 'Karmyogi Nagar, Nashik',

    brochure: 'projects/safalya-brochure/brochure.pdf',

    projectDetailsUrl: 'projects/safalya-brochure/shree-safalya.html'

  },

  {

    id: 'shree-pandurang',

    name: 'ShreePandurang',

    category: 'ongoing',

    image: 'images/projects/shree-pandurang.jpg',

    logo: 'images/projects/logos/shree-pandurang-logo.png',

    shortDescription: 'Ongoing residential development by Shreeyog Builders and Land Developers.',

    location: 'Tapovan Road, Nashik',

    brochure: 'projects/pandurang-brochure/brochure.pdf',

    projectDetailsUrl: 'projects/pandurang-brochure/shree-pandurang.html'

  },

  {

    id: 'shree-bramhand',

    name: 'ShreeBramhand',

    category: 'ongoing',

    image: 'images/projects/shree-bramhand.jpg',

    logo: 'images/projects/logos/shree-bramhand-logo.png',

    shortDescription: 'Ongoing residential landmark by Shreeyog Builders and Land Developers.',

    location: 'Bodhale Nagar, Nashik',

    brochure: 'projects/bramhand-brochure/brochure.pdf',

    projectDetailsUrl: 'projects/bramhand-brochure/shree-bramhand.html'

  },

  {

    id: 'shree-nandan',

    name: 'ShreeNandan',

    category: 'ongoing',

    image: 'images/projects/shree-nandan.jpg',

    logo: 'images/projects/logos/shree-nandan-logo.png',

    detailLink: 'projects/nandan-brochure/shree-nandan.html',

    shortDescription: 'Ongoing residential development by Shreeyog Builders and Land Developers.',

    location: 'Kathe Galli, Nashik'

  },

  {

    id: 'shree-venkatesh',
    name: 'ShreeVenkatesh Park',
    category: 'ongoing',
    image: 'images/projects/shree-venkatesh.jpg',
    logo: 'images/projects/logos/shree-venkatesh-logo.png',
    shortDescription: 'Ongoing residential development by Shreeyog Builders and Land Developers.',
    location: 'Khode Nagar, Nashik',
    brochure: 'projects/venkatesh-brochure/brochure.pdf',
    projectDetailsUrl: 'projects/venkatesh-brochure/shree-venkatesh.html'

  },

  {

    id: 'shree-malhar',

    name: 'ShreeMalhar',

    category: 'ongoing',

    image: 'images/projects/shree-malhar.jpg',

    logo: 'images/projects/logos/shree-malhar-logo.png',

    shortDescription: 'Ongoing residential landmark by Shreeyog Builders and Land Developers.',

    location: 'Gangapur Road, Nashik',

    brochure: 'projects/malhar-brochure/brochure.pdf',

    projectDetailsUrl: 'projects/malhar-brochure/shree-malhar.html'

  }





];







// Computed helpers to preserve existing API for standalone project pages



const ONGOING_PROJECTS = ALL_PROJECTS.filter(p => p.category === 'ongoing');



const COMPLETED_PROJECTS = ALL_PROJECTS.filter(p => p.category === 'completed');







// Verified Community Amenities (featured on Completed Projects)



const COMPLETED_AMENITIES = [



  {



    title: 'Jogging Track',



    desc: 'Dedicated paved tracks designed for morning fitness and peaceful walking amidst landscaped greens.',



    icon: 'track'



  },



  {



    title: 'Rain Water Harvesting',



    desc: 'Sustainable conservation systems ensuring water replenishment and ecological responsibility.',



    icon: 'water'



  },



  {



    title: 'Solar System',



    desc: 'Energy-efficient solar integrations powering common areas with clean renewable energy.',



    icon: 'solar'



  },



  {



    title: 'Gazebo',



    desc: 'Sheltered outdoor relaxation pavilion for community gatherings and quiet evening reflection.',



    icon: 'gazebo'



  },



  {



    title: 'Kids Play Area',



    desc: 'Safe, dedicated recreational spaces with modern play equipment for children.',



    icon: 'kids'



  },



  {



    title: 'Branded Auto-Door Lift',



    desc: 'High-speed, energy-efficient automated passenger elevators with comprehensive safety systems.',



    icon: 'lift'



  },



  {



    title: 'Indoor & Outdoor Gym',



    desc: 'Fully equipped fitness facilities supporting healthy, active lifestyles for all residents.',



    icon: 'gym'



  },



  {



    title: 'Party Area',



    desc: 'Multi-purpose open-air celebration deck for festive occasions and family events.',



    icon: 'party'



  },



  {



    title: 'Yoga Sitting Place',



    desc: 'Tranquil meditation and yoga zones oriented for morning sunlight and fresh air.',



    icon: 'yoga'



  }



];









// ----------------------------------------------------------

// HIGHLIGHTED PROJECTS (6 Curated Client-Selected Landmarks)

// Exact order: ShreeBramhand, ShreeVishwa, ShreeSafalya,

//              ShreeNath Enclave, ShreeSamruddhi Park, ShreeVenkatesh Park

// ----------------------------------------------------------

const HIGHLIGHTED_PROJECT_IDS = [

  'shree-bramhand',

  'shree-vishwa',

  'shree-safalya',

  'shree-nath-enclave',

  'shree-samruddhi-park',

  'shree-venkatesh'

];



const HIGHLIGHTED_PROJECTS = HIGHLIGHTED_PROJECT_IDS.map(id => ALL_PROJECTS.find(p => p.id === id)).filter(Boolean);



if (typeof module !== 'undefined' && module.exports) {



  module.exports = { ALL_PROJECTS, ONGOING_PROJECTS, COMPLETED_PROJECTS, HIGHLIGHTED_PROJECTS, HIGHLIGHTED_PROJECT_IDS, COMPLETED_AMENITIES };



}



