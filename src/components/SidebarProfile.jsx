function SidebarProfile({ profile }) {
  return (
    <section className="profile-block">
      <img src={profile.avatar} alt={`${profile.name} profile`} className="avatar-image" />
      <h1>{profile.name}</h1>
      <p className="tag">{profile.title}</p>
      {profile.subtitle.map((item) => (
        <p className="tag" key={item}>
          {item}
        </p>
      ))}
    </section>
  );
}

export default SidebarProfile;
