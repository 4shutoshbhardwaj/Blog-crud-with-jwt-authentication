import React from 'react'

const Menu = () => {
    
    const posts = [
        {
        id: 1,
        title: "Beautiful Nature",
        desc: "Explore the beauty of nature with stunning landscapes and scenic views.",
        image:
            "https://images.pexels.com/photos/691668/pexels-photo-691668.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
        },
        {
        id: 2,
        title: "Mountain Landscape",
        desc: "Experience breathtaking mountain views surrounded by clouds and greenery.",
        image:
            "https://images.pexels.com/photos/417074/pexels-photo-417074.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
        },
        {
        id: 3,
        title: "Ocean View",
        desc: "Relax with beautiful ocean waves and peaceful coastal scenery.",
        image:
            "https://images.pexels.com/photos/457882/pexels-photo-457882.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
        },
        {
        id: 4,
        title: "Forest Adventure",
        desc: "Discover a peaceful forest surrounded by beautiful green trees.",
        image:
            "https://images.pexels.com/photos/167684/pexels-photo-167684.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
        },
        {
        id: 5,
        title: "Sunset Beauty",
        desc: "Enjoy a magical sunset painting the sky with warm golden colors.",
        image:
            "https://images.pexels.com/photos/1366919/pexels-photo-1366919.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
        },
        {
        id: 6,
        title: "Green Mountains",
        desc: "A beautiful view of lush green mountains surrounded by nature.",
        image:
            "https://images.pexels.com/photos/1761279/pexels-photo-1761279.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
        },
    ];

  return (
    <div className='menu'>
        <h1>Other posts you may like</h1>
        {
            posts.map(post=>(
                <div className='post' key={post.id}>
                    <img src={post.image} alt="image"/>
                    <h2>{post.title}</h2>
                    <button>Read More</button>
                </div>
            ))
        }
    </div>
  )
}

export default Menu