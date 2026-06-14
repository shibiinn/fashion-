import React from 'react'
import img from './assets/img.jpeg'
import './Home.scss'



function Home() {
  return (
    <div className = "container">
         <div className = "box">
        {/* <img src="https://images.ctfassets.net/hrltx12pl8hq/5596z2BCR9KmT1KeRBrOQa/4070fd4e2f1a13f71c2c46afeb18e41c/shutterstock_451077043-hero1.jpg?fit=fill&w=600&h=400" alt="" />
        <img src="{img}" alt="" /> */}


            </div> 
            {/* <div>{props.fruit}</div> */}
            <div>{props.user.name}</div>
            <div>
              {props.user.map((usr,index)=>(
                <div key={index}>
                  <h1>{usr.name}</h1>
                  <p>{usr.place}</p>

                </div>

              ))}
              </div>

            

    </div>
  )
}

export default Home