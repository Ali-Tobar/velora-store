import { Heading } from "@components/common";
import { useAppSelector } from "@store/hooks";

const Account = () => {
  // Read the signed-in user's details from the auth state.
  const accountInfo = useAppSelector((state) => state.auth.user);

  return (
    <>
      <Heading title="Account Info" />
      <ol>
        <li>
          <strong>First Name:</strong> {accountInfo?.firstName ?? "N/A"}
        </li>
        <li>
          <strong>Last Name:</strong> {accountInfo?.lastName ?? "N/A"}
        </li>
        <li>
          <strong>Email:</strong> {accountInfo?.email ?? "N/A"}
        </li>
      </ol>
    </>
  );
};

export default Account;