class UserDTO {
  static fromEntity(user) {
    const { password, ...userWithoutPassword } = user;
    return {
      id: user.user_id,
      loginId: user.login_id,
      displayName: user.display_name,
      firstName: user.first_name,
      lastName: user.last_name,
      userType: user.user_type,
      createdAt: user.created_at
    };
  }
}

module.exports = UserDTO;