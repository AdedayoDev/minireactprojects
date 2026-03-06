import { Card, Container, Data } from "./Data.jsx";

export const Day1 = () => {
  const user = {
    id: 1,
    name: "Joe",
    role: "Admin",
    profile: {
      avatar: "avatar.png",
      social: {
        twitter: "@joe",
        github: "joeDev",
      },
    },
    permission: ["read", "write", "delete"],
  };

  const { name, role, ...rest } = user;
  const newUser = { userName: name, userRole: role, ...rest };
  const userSummary = `${newUser.userName} is an example of ${newUser.userRole}`;

  const [firstPermission, ...otherPermissions] = user.permission;
  const permissionSummary = `The first permission is ${firstPermission} while the others are ${otherPermissions.join(", ")}`;

  const cardButtons = [
    { label: "Buy Now", onClick: () => alert("Buying") },
    { label: "Information", onClick: () => alert("More Infor") },
  ];

  const style = {
    backgroundColor: "red",
    padding: "20px",
    textColor: "red",
  }

  return (
    <div className=''>
      <Data
        paragraph='This is the boy that should be beaten'
        links='I think we should have done better'
        body="What i'm seeing "
      />

      <div>{userSummary}</div>
      <div>{permissionSummary}</div>

      <Card
        title='Card Title'
        description='This is a description of the card.'
        buttons={cardButtons}
        backgroundColor='blue'
        textColor='white'
        borderRadius='5px'
      />


      <Container style={{ backgroundColor: "lightblue", padding: "20px", border: "1px solid black" }}>
        <h1 style={style}>This is the Header</h1>
        <p>This is some content inside the container.</p>
      </Container>
    </div>
  );
};
