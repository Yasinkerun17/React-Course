import React from 'react'
import userphoto from '../assets/yasinPhoto.jpg'
const UserCard = (props) => {
  return (
    <div className='user-container'>
      <p id='username'>{props.name}</p>
      <img id='userimg' src='' alt={props.name}></img>
      <p id='user-desc'>{props.desc}{props.name}</p>
    </div>
  )
}

export default UserCard
