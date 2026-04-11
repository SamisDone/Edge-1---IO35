function UserStatus({ isOnline }: { isOnline: boolean }) {
  return (
    <span>
      {isOnline ? 'Active' : 'Offline'}
    </span>
  );
}

export default UserStatus;
