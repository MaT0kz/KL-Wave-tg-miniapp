import styles from './TeamMemberCard.module.css'

const TeamMemberCard = ({ memberPhotoUrl, memberName, memberRoles, memberExperience, aboutJobText, skillsList }) => {

    return (
        <div className={styles.memberCard}>
            <img src={memberPhotoUrl} alt="Изображение члена команды" />
            <div className={styles.memberInfoBlock}>
                <div className={styles.memberInfo}>
                    <div className={styles.memberRolesBlock}>
                        <h3 className={styles.memberName}>
                            {memberName}
                        </h3>
                        <p>
                            {memberRoles}
                        </p>
                        <span>
                            {memberExperience}
                        </span>
                    </div>
                    <p className={styles.jobText}>
                        {aboutJobText}
                    </p>
                </div>
                <div className={styles.skillsListBlock}>
                    {
                        skillsList.map((skill, index) => (
                            <span key={`skill-${index}`} className={styles.skill}>
                                {skill}
                            </span>
                        ))
                    }
                </div>
            </div>
        </div>
    )
}

export default TeamMemberCard