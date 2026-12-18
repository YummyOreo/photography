import { newGallery, importPhoto } from "./gallery.js";

let photos = [
	importPhoto("../assets/photos/portfolio/1.jpg", "Protester gets arrested after fight with counter protester before May Day march in Union Park, Chicago on May 1, 2026."),
	importPhoto("../assets/photos/portfolio/2.jpg", "Redshirt junior forward Ryan Soulis dunks during a game against Stony Brook. Nov. 6, 2026. (Quinn Yates/The Daily Northwestern)", "https://dailynorthwestern.com/2026/11/09/photo/gallery-mens-basketball-defeats-stony-brook-78-65/"),
	importPhoto("../assets/photos/portfolio/3.jpg", "Student, parents and teachers marched towards Joseph E. Hill Early Childhood Center, where a District 65 committee meeting was held on Nov. 9, 2026. (Quinn Yates/The Daily Northwestern)", "https://dailynorthwestern.com/2026/11/10/city/d65-educators-families-protest-proposed-closures-financial-errors/"),
	importPhoto("../assets/photos/portfolio/4.jpg", "The Chicago Bike Sox arrive at Rate Field. Aug. 25, 2026."),
	importPhoto("../assets/photos/portfolio/5.jpg", "Declan Miller (Carleton College CUT), Gavin Abrahamsson (Massachusetts Zoodisc) and Wyatt Kellman (Massachusetts Zoodisc) fend for disc in championship game during the open Ultimate Frisbee D1 Championship in Rockford, Ill. On May 25, 2026. (Quinn Yates for Illinois Ultimate)"),
	importPhoto("../assets/photos/portfolio/18.jpg", "Northwestern Field hockey celebrates after returning as national champions. The win in Louisville eariler in the day represents the Wildcats third straight national championship. Nov. 23, 2026. (Quinn Yates/The Daily Northwestern)", "https://dailynorthwestern.com/2026/11/23/photo/gallery-field-hockey-returns-champions-met-with-crowd-of-supporters/"),
	// importPhoto("../assets/photos/portfolio/6.jpg", "People walk on a bridge to the Art Institute in Chicago as wildfire smoke fills the air."),
	importPhoto("../assets/photos/portfolio/7.jpg", "After over half a century at Northwestern, Kevin Leonard is retiring. During his tenure, Leonard said he placed an emphasis on capturing the entire lives of individuals featured in the University’s archives. (Quinn Yates/The Daily Northwestern)", "https://dailynorthwestern.com/2026/11/29/lateststories/university-historian-kevin-leonard-reflects-on-half-century-career-ahead-of-upcoming-retirement/"),
	importPhoto("../assets/photos/portfolio/8.jpg", "Students of two Evanston elementary schools set to close due speak out against the closures during a Dec. 14 Evanston/Skokie School District 65 Board of Education Meeting.", "https://dailynorthwestern.com/2026/12/16/city/the-beginning-of-a-new-normal-d65-names-new-interim-superintendent-financial-advisers-warn-of-future-reductions-in-wake-of-school-closures/"),
	importPhoto("../assets/photos/portfolio/9.jpg", "Juex Urbains BMX event in Montreal, Canada. March 21, 2026."),
	importPhoto("../assets/photos/portfolio/10.jpg", "Carleton College's Syzygy wins the womens' Ultimate Frisbee D1 Championship against the University of British Columbia in Rockford, Ill. on May 25, 2026.  (Quinn Yates for Illinois Ultimate)"),
	importPhoto("../assets/photos/portfolio/11.jpg", "Protesters gather in Scoville Park, Oak Park, Ill., to protest against ICE. Jan. 30, 2026."),
	importPhoto("../assets/photos/portfolio/13.jpg", "Netherland fans stay up past 1am to watch the Netherlands vs. Tunisia World Cup game under the light from a parking meeter in Amsterdam on June 26, 2026."),
	importPhoto("../assets/photos/portfolio/14.jpg", "Former Evanston Mayor Daniel Biss (right) wins Illinois' 9th Congressional District, replacing Jan Schakowsky (left). Nov. 3, 2026. (Quinn Yates/The Daily Northwestern)", "https://dailynorthwestern.com/2026/11/03/city/biss-projected-to-win-illinois-9th-congressional-district-race/"),
	importPhoto("../assets/photos/portfolio/15.jpg", "Junior guard Angelo Ciaravino fights for the ball against Stony Brook. Nov. 6, 2026. (Quinn Yates/The Daily Northwestern)", "https://dailynorthwestern.com/2026/11/09/photo/gallery-mens-basketball-defeats-stony-brook-78-65/"),
	importPhoto("../assets/photos/portfolio/16.jpg", "Large building fire in Maywood, Ill. on April 4, 2026."),
	importPhoto("../assets/photos/portfolio/17.jpg", "Jacob White poses for a portrait. He started to post on social media about his Friday morning jumps into the lake shortly after moving to Chicago, attracting around a hundred people to join him. One reason he started was as a way to meet people. 'Moving to a big city is challenging to go out and meet new friends. So I was like, [Frosty Fridays] is a good way to, you know, connect with people.' June 24, 2026"),
]

let gallery = newGallery(photos, document.getElementById("photos"))

