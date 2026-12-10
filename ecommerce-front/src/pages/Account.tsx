import { BadgeCheck } from "lucide-react";
import { Col, Row } from "react-bootstrap";
import { Heading } from "@components/common";
import { useAppSelector } from "@store/hooks";
import styles from "./Account.module.css";

const Account = () => {
  // Read the signed-in user's details from the auth state.
  const accountInfo = useAppSelector((state) => state.auth.user);
  const initials =
    `${accountInfo?.firstName?.[0] ?? ""}${accountInfo?.lastName?.[0] ?? ""}`.toUpperCase() ||
    "U";

  return (
    <div className={styles.accountPage}>
      <Heading title="Account Info" />
      <p className={styles.pageSubtitle}>
        Manage your personal profile details
      </p>

      <section className={styles.profileCard}>
        <div className={styles.cardHeader}>
          <div className={styles.identityGroup}>
            <div className={styles.avatarBadge} aria-hidden="true">
              {initials}
            </div>
            <div>
              <h3 className={styles.fullName}>
                {accountInfo
                  ? `${accountInfo.firstName} ${accountInfo.lastName}`
                  : "N/A"}
              </h3>
              <p className={styles.emailSubtext}>
                {accountInfo?.email ?? "N/A"}
              </p>
            </div>
          </div>

          <span className={styles.memberBadge}>
            <BadgeCheck size={15} strokeWidth={2} aria-hidden="true" />
            Verified Member
          </span>
        </div>

        <Row className="g-3">
          <Col sm={6}>
            <div className={styles.fieldTile}>
              <span className={styles.fieldLabel}>First Name</span>
              <p className={styles.fieldValue}>
                {accountInfo?.firstName ?? "N/A"}
              </p>
            </div>
          </Col>

          <Col sm={6}>
            <div className={styles.fieldTile}>
              <span className={styles.fieldLabel}>Last Name</span>
              <p className={styles.fieldValue}>
                {accountInfo?.lastName ?? "N/A"}
              </p>
            </div>
          </Col>

          <Col xs={12}>
            <div className={styles.fieldTile}>
              <span className={styles.fieldLabel}>Email Address</span>
              <p className={styles.fieldValue}>
                {accountInfo?.email ?? "N/A"}
              </p>
            </div>
          </Col>
        </Row>
      </section>
    </div>
  );
};

export default Account;
