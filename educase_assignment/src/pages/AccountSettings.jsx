import React from 'react'
// import profile_pic from "../assets/profile_pic.png"
// import cam from "../assets/cam_icn.png"
export default function AccountSettings() {
  return (
    <>
    <div className="display">
      <div className="top">
        Account Settings
      </div >


        <div className="profile-display">

      <div className="profile-head">
        <img className="profile-pic" src='/profile_pic.png' ></img>
        <img className="camara-icn" src="/cam_icn.png"></img>
      </div>
      <div className="profile-head-txt">
        <div className="profile-title">Marry Doe</div>
        <div className="profile-mail">Marry@Gmail.Com</div>
      </div>
    
        </div>

        <div className="profile-content">
            Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat, Sed Diam
        </div>

        <div className="dotted-border"></div>
        <div className="dotted-border bottom"></div>



    </div>
    </>
  )
}
