import { useEffect,useState } from 'react';
import {Link} from "react-router-dom";
import axios from "axios";

const Home = () => {
  const [posts,setPosts]=useState([]);
  
  useEffect(()=>{
    const fetchData=async()=>{
      try{
        const res=await axios.get("/posts");
        setPosts(res.data);
        console.log(posts);
      }catch(err){
        console.log(err);
      }
    }
    fetchData();
  }, [])

  return (
    <div className='home'>
      <div className="posts">
        {
          posts.map((post)=>(
            <div className='post' key={post.id}>
              <div className='img'>
                <img src={post.img} alt='image'/>
              </div>
              <div className='content'>
                <Link className='link' to={`/post/${post.id}`}>
                  <h1>{post.title}</h1>
                </Link>
                <p>{post.desc}</p>
                <button>Read More</button>
              </div>
            </div>
          ))
        }
      </div>
    </div>
  )
}

export default Home


  // const posts = [
  //   {
  //     id: 1,
  //     title: "Beautiful Nature",
  //     desc: "Explore the beauty of nature with stunning landscapes and scenic views.",
  //     image:
  //       "https://images.pexels.com/photos/691668/pexels-photo-691668.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
  //   },
  //   {
  //     id: 2,
  //     title: "Mountain Landscape",
  //     desc: "Experience breathtaking mountain views surrounded by clouds and greenery.",
  //     image:
  //       "https://images.pexels.com/photos/417074/pexels-photo-417074.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
  //   },
  //   {
  //     id: 3,
  //     title: "Ocean View",
  //     desc: "Relax with beautiful ocean waves and peaceful coastal scenery.",
  //     image:
  //       "https://images.pexels.com/photos/457882/pexels-photo-457882.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
  //   },
  //   {
  //     id: 4,
  //     title: "Forest Adventure",
  //     desc: "Discover a peaceful forest surrounded by beautiful green trees.",
  //     image:
  //       "https://images.pexels.com/photos/167684/pexels-photo-167684.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
  //   },
  //   {
  //     id: 5,
  //     title: "Sunset Beauty",
  //     desc: "Enjoy a magical sunset painting the sky with warm golden colors.",
  //     image:
  //       "https://images.pexels.com/photos/1366919/pexels-photo-1366919.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
  //   },
  //   {
  //     id: 6,
  //     title: "Green Mountains",
  //     desc: "A beautiful view of lush green mountains surrounded by nature.",
  //     image:
  //       "https://images.pexels.com/photos/1761279/pexels-photo-1761279.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
  //   },
  // ];
