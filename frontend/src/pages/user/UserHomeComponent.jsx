import React from 'react'
import UserInfoComponent from './UserInfoComponent'
import UserFriendsComponent from './UserFriendsComponent'
import AskQuestionCompoenet from './AskQuestionCompoenet'
import UserQuestionsList from './UserQuestionsList'
import UserAnswersList from './UserAnswersList'

const UserHomeComponent = () => {
  return (
    <div style={{overflowY:"scroll",maxHeight:"100vh",padding:"10px"}}>
        <UserInfoComponent></UserInfoComponent>

        <UserFriendsComponent></UserFriendsComponent>
        
        <AskQuestionCompoenet></AskQuestionCompoenet>

        <UserQuestionsList></UserQuestionsList>

        <UserAnswersList></UserAnswersList>
    </div>
  )
}

export default UserHomeComponent