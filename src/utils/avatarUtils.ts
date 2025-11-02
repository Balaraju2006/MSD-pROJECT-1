// Avatar utility functions
export const generateRandomAvatar = (name: string): string => {
  // Simple gender detection based on common names (you can expand this)
  const maleNames = ['john', 'mike', 'david', 'james', 'robert', 'william', 'richard', 'charles', 'thomas', 'christopher', 'daniel', 'matthew', 'anthony', 'mark', 'donald', 'steven', 'paul', 'andrew', 'joshua', 'kenneth', 'kevin', 'brian', 'george', 'timothy', 'ronald', 'jason', 'edward', 'jeffrey', 'ryan', 'jacob', 'gary', 'nicholas', 'eric', 'jonathan', 'stephen', 'larry', 'justin', 'scott', 'brandon', 'benjamin', 'samuel', 'gregory', 'alexander', 'patrick', 'frank', 'raymond', 'jack', 'dennis', 'jerry', 'tyler', 'aaron', 'jose', 'henry', 'douglas', 'adam', 'peter', 'nathan', 'zachary', 'kyle', 'walter', 'harold', 'carl', 'jeremy', 'arthur', 'gerald', 'lawrence', 'sean', 'christian', 'ethan', 'austin', 'joe', 'albert', 'jesse', 'willie', 'mason', 'juan', 'roy', 'ralph', 'eugene', 'wayne', 'louis', 'philip', 'bobby', 'johnny', 'harshith', 'vemula'];
  
  const femaleNames = ['mary', 'patricia', 'jennifer', 'linda', 'elizabeth', 'barbara', 'susan', 'jessica', 'sarah', 'karen', 'nancy', 'lisa', 'betty', 'helen', 'sandra', 'donna', 'carol', 'ruth', 'sharon', 'michelle', 'laura', 'sarah', 'kimberly', 'deborah', 'dorothy', 'lisa', 'nancy', 'karen', 'betty', 'helen', 'sandra', 'donna', 'carol', 'ruth', 'sharon', 'michelle', 'laura', 'sarah', 'kimberly', 'deborah', 'dorothy', 'amy', 'angela', 'brenda', 'emma', 'olivia', 'cynthia', 'marie', 'janet', 'catherine', 'frances', 'christine', 'samantha', 'debra', 'rachel', 'carolyn', 'janet', 'virginia', 'maria', 'heather', 'diane', 'julie', 'joyce', 'victoria', 'kelly', 'christina', 'joan', 'evelyn', 'judith', 'megan', 'cheryl', 'andrea', 'hannah', 'jacqueline', 'martha', 'gloria', 'teresa', 'sara', 'janice', 'jean', 'alice', 'madison', 'doris', 'abigail', 'julia', 'judy', 'grace', 'denise', 'amber', 'marilyn', 'beverly', 'danielle', 'rose', 'brittany', 'diana', 'natalie', 'sophia', 'alexis', 'lori', 'kayla', 'jane'];
  
  // Convert name to lowercase for comparison
  const lowerName = name.toLowerCase();
  
  // Check if the name contains any male or female names
  const isMale = maleNames.some(maleName => lowerName.includes(maleName));
  const isFemale = femaleNames.some(femaleName => lowerName.includes(femaleName));
  
  // Random avatar emojis
  const maleAvatars = [
    '👨', '👨‍💼', '👨‍🎓', '👨‍🔬', '👨‍💻', '👨‍🎨', '👨‍🚀', '👨‍✈️', '👨‍🚒', '👨‍🏫',
    '🧑', '🧑‍💼', '🧑‍🎓', '🧑‍🔬', '🧑‍💻', '🧑‍🎨', '🧑‍🚀', '🧑‍✈️', '🧑‍🚒', '🧑‍🏫',
    '👦', '👨‍🦱', '👨‍🦰', '👨‍🦳', '👨‍🦲', '🧑‍🦱', '🧑‍🦰', '🧑‍🦳', '🧑‍🦲',
    '🤵', '👨‍🍳', '👨‍🔧', '👨‍🏭', '👨‍💼', '👨‍🔬', '👨‍🎨', '👨‍✈️', '👨‍🚀', '👨‍🚒'
  ];
  
  const femaleAvatars = [
    '👩', '👩‍💼', '👩‍🎓', '👩‍🔬', '👩‍💻', '👩‍🎨', '👩‍🚀', '👩‍✈️', '👩‍🚒', '👩‍🏫',
    '🧑', '🧑‍💼', '🧑‍🎓', '🧑‍🔬', '🧑‍💻', '🧑‍🎨', '🧑‍🚀', '🧑‍✈️', '🧑‍🚒', '🧑‍🏫',
    '👧', '👩‍🦱', '👩‍🦰', '👩‍🦳', '👩‍🦲', '🧑‍🦱', '🧑‍🦰', '🧑‍🦳', '🧑‍🦲',
    '👰', '👩‍🍳', '👩‍🔧', '👩‍🏭', '👩‍💼', '👩‍🔬', '👩‍🎨', '👩‍✈️', '👩‍🚀', '👩‍🚒'
  ];
  
  const neutralAvatars = [
    '😊', '😄', '😃', '😁', '😆', '😅', '🤣', '😂', '🙂', '🙃',
    '😉', '😇', '🥰', '😍', '🤩', '😘', '😗', '😚', '😙', '😋',
    '😛', '😜', '🤪', '😝', '🤑', '🤗', '🤭', '🤫', '🤔', '🤐',
    '🤨', '😐', '😑', '😶', '😏', '😒', '🙄', '😬', '🤥', '😌',
    '😔', '😪', '🤤', '😴', '😷', '🤒', '🤕', '🤢', '🤮', '🤧',
    '🥵', '🥶', '🥴', '😵', '🤯', '🤠', '🥳', '😎', '🤓', '🧐',
    '👤', '👥', '🦸', '🦹', '🧙', '🧚', '🧛', '🧜', '🧝', '🧞'
  ];
  
  // Select avatar based on detected gender
  let selectedAvatars;
  if (isMale && !isFemale) {
    selectedAvatars = maleAvatars;
  } else if (isFemale && !isMale) {
    selectedAvatars = femaleAvatars;
  } else {
    // If gender is unclear or both detected, use neutral avatars
    selectedAvatars = neutralAvatars;
  }
  
  // Generate a consistent index based on name hash for consistency
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    const char = name.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash; // Convert to 32-bit integer
  }
  const index = Math.abs(hash) % selectedAvatars.length;
  return selectedAvatars[index];
};

// Generate a completely random emoji (not based on name)
export const generateCompletelyRandomEmoji = (): string => {
  const allEmojis = [
    '😊', '😄', '😃', '😁', '😆', '😅', '🤣', '😂', '🙂', '🙃',
    '😉', '😇', '🥰', '😍', '🤩', '😘', '😗', '😚', '😙', '😋',
    '😛', '😜', '🤪', '😝', '🤑', '🤗', '🤭', '🤫', '🤔', '🤐',
    '🤨', '😐', '😑', '😶', '😏', '😒', '🙄', '😬', '🤥', '😌',
    '👨', '👨‍💼', '👨‍🎓', '👨‍🔬', '👨‍💻', '👨‍🎨', '👨‍🚀', '👨‍✈️', '👨‍🚒', '👨‍🏫',
    '👩', '👩‍💼', '👩‍🎓', '👩‍🔬', '👩‍💻', '👩‍🎨', '👩‍🚀', '👩‍✈️', '👩‍🚒', '👩‍🏫',
    '👦', '👧', '👨‍🦱', '👨‍🦰', '👨‍🦳', '👨‍🦲', '👩‍🦱', '👩‍🦰', '👩‍🦳', '👩‍🦲',
    '🧑', '🧑‍💼', '🧑‍🎓', '🧑‍🔬', '🧑‍💻', '🧑‍🎨', '🧑‍🚀', '🧑‍✈️', '🧑‍🚒', '🧑‍🏫',
    '🤵', '👰', '👨‍🍳', '👩‍🍳', '👨‍🔧', '👩‍🔧', '👨‍🏭', '👩‍🏭', '👤', '👥',
    '🦸', '🦹', '🧙', '🧚', '🧛', '🧜', '🧝', '🧞', '🧟', '🧠'
  ];
  
  const randomIndex = Math.floor(Math.random() * allEmojis.length);
  return allEmojis[randomIndex];
};
