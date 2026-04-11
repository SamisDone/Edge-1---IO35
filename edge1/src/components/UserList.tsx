import Greeting from './Greeting';
import UserStatus from './UserStatus';

function UserList() {
  return (
    <div>
      <Greeting name="Rahim" age={20}>
        <UserStatus isOnline={true} />
      </Greeting>
      <Greeting name="Karim" age={22}>
        <UserStatus isOnline={false} />
      </Greeting>
      <Greeting name="Sima" age={21}>
        <UserStatus isOnline={true} />
      </Greeting>
    </div>
  );
}

export default UserList;
