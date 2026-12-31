const textNodesXml = `
  <textNodes>

  <textNode id="1">
  <text>At noon, a letter sealed with red wax slides under your office door. By the time you get to the hall, it’s empty. Whoever hired you for your last case at least had the decency to knock.</text>
  <options>
  <option nextText="2">
  <text>Break the seal</text>
  </option>
  </options>
  </textNode>


  <textNode id="2">
  <text>“Detective, meet me at the villa at two this afternoon. Come alone. Tell no one.” Below the address, a thumbprint smudges the ink where a signature ought to be. You have two hours, and you’ve seen that crest in the wax before.</text>
  <options>
  <option nextText="3">
  <text>Head straight to the villa</text>
  </option>

  <option nextText="4">
  <text>Trace the crest</text>
  <setState>
  <information>true</information>
  </setState>
  </option>

  <option nextText="5">
  <text>Toss the letter away</text>
  </option>
  </options>
  <img>envelope.png</img>
  </textNode>


  <textNode id="3">
  <text>The villas here stand so far apart that you can barely see one from the next. You park down the road. At the address in the letter, a guard stands on the front steps, watching you approach.</text>
  <options>
  <option nextText="22">
    <text>Approach the guard</text>
  </option>

  <option nextText="14">
    <text>Circle around back</text>
  </option>
  </options>
  <img>bodyguard.png</img>
  </textNode>


  <textNode id="22">
  <text>The guard steps into your path. “That’s far enough. Who sent you?”</text>
  <options>
  <option nextText="30">
    <text>Tell him about the letter</text>
  </option>

  <option nextText="31">
    <text>“Benjamin sent me to help.”</text>
    <requiredState>
    <information>true</information>
    </requiredState>
  </option>
  </options>
  <img>bodyguard.png</img>
  </textNode>


  <textNode id="30">
    <text>“A letter?” He holds out his hand. As you reach into your pocket, he pulls you inside. The door clicks shut. A single shot rings out.</text>
    <options>
    <option nextText="-1">
        <text>Try again</text>
    </option>
    </options>
    <img>died.png</img>
  </textNode>


  <textNode id="31">
  <text>“Benjamin sent another one?” The guard sighs and steps aside. “Attic. All the way up.” A strip of worn carpet runs up the center of a marble staircase. The guard turns his back on you.</text>
  <options>
  <option nextText="32">
    <text>Head up to the attic</text>
  </option>

  <option nextText="33">
    <text>Take a swing at him</text>
  </option>
  </options>
  <img>interior.png</img>
  </textNode>

  <textNode id="32">
  <text>A street map covers one wall of the attic. Two men in suits sit at a table buried in paperwork. One studies you for a moment, then pushes a folder across the table. “You’re on accounts. Start with these.”</text>
  <options>
  <option nextText="42">
  <text>Open the folder</text>
  </option>

  <option nextText="43">
  <text>“What am I looking for?”</text>
  </option>
  </options>
  <img>room.png</img>
  </textNode>


  <textNode id="43">
    <text>Both pencils stop moving. “Benjamin would’ve told you that.” One man gets up and shuts the door. “That idiot downstairs will let anyone in.” You make it halfway out of your chair before they pin you to the floor. Everything goes dark.</text>
    <options>
    <option nextText="-1">
        <text>Try again</text>
    </option>
    </options>
    <img>died.png</img>
  </textNode>


  <textNode id="42">
  <text>The tobacco company’s tax returns tell one story. Its ledgers tell another. You copy a few figures to look busy. An hour later, one of the men stretches. “Anyone fancy a cigar out back?” His partner is already at the door.</text>
  <options>
  <option nextText="40">
  <text>Join them outside</text>
  </option>

  <option nextText="41">
  <text>Stay and check the books</text>
  </option>
  </options>
  <img>folder.png</img>
  </textNode>


  <textNode id="40">
  <text>Halfway through his cigar, one man checks his watch. “Let’s see if our friend feels like talking.” He unlocks the back door. You follow him down a flight of damp stone steps. Behind a second door, a man sits slumped in a chair, wrists cuffed. You know that face. It’s Mr. Edward’s doctor.</text>
  <options>
   <option nextText="44">
  <text>Keep quiet and watch</text>
  </option>
  </options>
  <img>steps.png</img>
  </textNode>


  <textNode id="44">
  <text>“Wake up, Doc. Where did Edward hide the treasure?” The doctor opens his eyes. For a second, he looks straight at you. “I’m not telling you a thing.” The other man comes down the stairs, cracking his knuckles.</text>
  <options>
  <option nextText="61">
  <text>Talk them out of it</text>
  </option>

   <option nextText="62">
  <text>Keep your cover and watch</text>
  </option>
  </options>
  <img>doctor.png</img>
  </textNode>


  <textNode id="61">
  <text>“Give him another day or two on an empty stomach,” you say. “He’ll talk.” The man lowers his fist. “Lucky you, Doc.” The doctor gives you a small nod. Later, back in the attic, you hear two familiar voices arguing outside.</text>
  <options>
  <option nextText="48">
  <text>See who’s outside</text>
  </option>
  </options>
  <img>doctor.png</img>
  </textNode>


  <textNode id="62">
  <text>You keep quiet while they beat him. On the way out, you can’t bring yourself to meet his eyes. Back in the attic, you’re still staring at the same column of figures when you hear two familiar voices raised outside.</text>
  <options>
  <option nextText="48">
  <text>See who’s outside</text>
  </option>
  </options>
  <img>doctor.png</img>
  </textNode>


  <textNode id="41">
  <text>“I’ve got some catching up to do.” They shrug. “Your loss. These aren’t cheap.” The moment their footsteps fade, you reach for their notes. Beside each payment is a name. You recognize three tax officials. Between these notes and the returns, you have enough to report Edward for bribery and tax evasion.</text>
  <options>
  <option nextText="46">
  <text>Leave and report Edward</text>
  </option>

   <option nextText="47">
  <text>Put the notes back and wait</text>
  </option>
  </options>
  <img>notebook.png</img>
  </textNode>


  <textNode id="46">
  <text>You slip out with the records. The next morning’s front page shows the villa in flames. The cause is unknown. Months later, Edward goes to prison for bribery and pays a heavy fine. You still don’t know who wanted you at that house at two.</text>
  <options>
  <option nextText="-1">
        <text>Reopen the case</text>
  </option>
  </options>
  <img>burning.png</img>
  </textNode>


  <textNode id="47">
  <text>You slide the notes back just as the first man reaches the landing. For a while, the only sound is the scratch of pencils. Then a car door slams outside, and two familiar voices start shouting.</text>
  <options>
  <option nextText="48">
  <text>See who’s outside</text>
  </option>
  </options>
  <img>car.png</img>
  </textNode>


  <textNode id="33">
  <text>Your punch catches the guard by surprise. His fall brings two men in suits running down the stairs. One grabs your arms. You never see the blow that knocks you out.</text>
  <options>
  <option nextText="-1">
        <text>Try again</text>
  </option>
  </options>
  <img>died.png</img>
  </textNode>


  <textNode id="4">
  <text>The crest was stamped on a box of cigars Benjamin gave you last month. His father, Mr. Edward, owns the region’s largest tobacco company. You traced an attempt on Edward’s life to medicine supplied by his private doctor. Edward survived. The doctor went to prison. You dial Benjamin’s number. It’s been disconnected.</text>
  <options>
  <option nextText="3">
    <text>Go to the villa</text>
  </option>

  <option nextText="6">
    <text>Visit Benjamin at home</text>
  </option>
  </options>
  <img>cigars.png</img>
  </textNode>


  <textNode id="5">
    <text>Tomorrow’s headline reads: “Fire Destroys Secluded Villa.” The address matches the one on the letter. You fish it out of the bin and read the last line again. “Tell no one.”</text>
    <options>
    <option nextText="-1">
        <text>Reopen the case</text>
    </option>
    </options>
    <img>burning.png</img>
  </textNode>


   <textNode id="6">
    <text>Benjamin answers the door with a smile. “Detective! Tried calling the old number, did you? I keep meaning to give you the new one.” He waves you inside. “What brings you here?”</text>
    <options>
    <option nextText="7">
        <text>Show him the letter</text>
    </option>

    <option nextText="8">
        <text>Ask about his father</text>
    </option>
    </options>
    <img>visiting.png</img>
   </textNode>


  <textNode id="7">
  <text>Benjamin turns the envelope over. “Our old villa. Nobody’s lived there for years.” He glances at the clock. “We’re going to be late. Shall we take my car?”</text>
  <options>
  <option nextText="20">
    <text>Go with Benjamin</text>
  </option>

  <option nextText="21">
    <text>Go alone</text>
  </option>
  </options>
  <img>villa.png</img>
  </textNode>


  <textNode id="20">
  <text>It’s past two when Benjamin pulls up at the villa. He lets you walk ahead. Three guards rush you on the steps. As they force you to the ground, you call out to Benjamin. Behind you, a car door quietly closes. Then everything goes black.</text>
  <options>
  <option nextText="-1">
  <text>Try again</text>
  </option>
  </options>
  <img>died.png</img>
  </textNode>


  <textNode id="21">
  <text>You arrive alone, well past two. Three guards are waiting just inside the gate. You shout for help as they pin you down. Across the road, the nearest house is barely visible through the trees. Nobody comes.</text>
  <options>
  <option nextText="-1">
  <text>Try again</text>
  </option>
  </options>
  <img>died.png</img>
  </textNode>


  <textNode id="8">
  <text>“Father’s fine, thank you. Imagine the doctor doing that after all those years with us.” Benjamin changes the subject. “Did you like the cigars? We only make those for the family. You can’t buy them anywhere.”</text>
  <options>
  <option nextText="9">
    <text>“I don’t smoke, but thank you.”</text>
  </option>

  <option nextText="10">
    <text>“Loved them. Any chance of another box?”</text>
  </option>
  </options>
  <img>visiting.png</img>
  </textNode>


  <textNode id="10">
  <text>“I think there’s one box left in the cellar.” Benjamin pours you a coffee. “Make yourself comfortable. I might be a while.” His footsteps fade downstairs. The study door stands ajar.</text>
  <options>
  <option nextText="9">
    <text>Wait with your coffee</text>
  </option>

  <option nextText="12">
    <text>Slip into the study</text>
  </option>
  </options>
     <img>coffee.png</img>
  </textNode>


  <textNode id="9">
  <text>You leave Benjamin’s house and drive to the villa. It’s already past two. No one is waiting outside, but a light burns in the attic.</text>
  <options>
  <option nextText="13">
    <text>Knock on the front door</text>
  </option>

  <option nextText="14">
    <text>Circle around back</text>
  </option>
  </options>
     <img>villa.png</img>
  </textNode>


  <textNode id="13">
  <text>The front door opens a few inches. A guard peers through the gap. “Who are you? What do you want?”</text>
  <options>
  <option nextText="30">
    <text>Tell him about the letter</text>
  </option>

  <option nextText="31">
    <text>“Benjamin sent me to help.”</text>
  </option>
  </options>
     <img>interior.png</img>
  </textNode>


  <textNode id="14">
  <text>Behind the villa, a ladder reaches an open attic window. Beside it, a narrow door sits below ground level. You try the handle. Locked.</text>
  <options>
  <option nextText="26">
    <text>Try the key in the lock</text>
    <requiredState>
    <key>true</key>
    </requiredState>
  </option>

  <option nextText="27">
    <text>Climb to the attic</text>
  </option>

  <option nextText="13">
    <text>Go back and knock</text>
  </option>
  </options>
     <img>ladder.png</img>
  </textNode>


  <textNode id="27">
  <text>Your head clears the windowsill. Two men in suits look up from their papers. One reaches inside his jacket. A shot cracks through the attic, and the ladder slips out from under you.</text>
  <options>
  <option nextText="-1">
  <text>Try again</text>
  </option>
  </options>
  <img>died.png</img>
  </textNode>


  <textNode id="26">
  <text>The key turns. Cold, damp air rises from a stone staircase. You make your way down to a second door and stop to listen. Somewhere on the other side, a chain rattles.</text>
  <options>
  <option nextText="28">
    <text>Open the door</text>
  </option>
  </options>
     <img>steps.png</img>
  </textNode>


  <textNode id="28">
  <text>A man sits slumped in a chair, his wrists in handcuffs. It’s Edward’s private doctor. You watched a judge send him to prison last month. What’s he doing here?</text>
  <options>
  <option nextText="29">
    <text>Wake the doctor</text>
  </option>
  </options>
     <img>handcuffs.png</img>
  </textNode>


  <textNode id="29">
  <text>“Detective?” His voice is barely a whisper. “Aren’t you supposed to be in prison?” you ask. He gives a bitter laugh. “Benjamin switched the medicine. He found out his father had left me the family treasure in his will. He thought a conviction would cost me the inheritance.”</text>
  <options>
  <option nextText="35">
    <text>Offer your coat and ask why</text>
  </option>
  </options>
     <img>doctor.png</img>
  </textNode>


  <textNode id="35">
  <text>You drape your coat over his shoulders. “Why leave it to you?” He pulls the collar tight. “Benjamin only visited when he needed money. I think Edward wanted to teach him a lesson. Benjamin has friends on the force. They got me out of prison and brought me here. Now he wants to know where the treasure is.”</text>
  <options>
  <option nextText="37">
    <text>“Did you send the letter?”</text>
  </option>
  <option nextText="38">
    <text>“Who else is here?”</text>
  </option>
  </options>
     <img>coat.png</img>
  </textNode>


  <textNode id="37">
  <text>“A letter? Detective, look at my hands.” He lifts his wrists as far as the cuffs will allow. “They haven’t even let me hold a spoon.”</text>
  <options>
  <option nextText="38">
    <text>“Who else is here?”</text>
  </option>

  <option nextText="39">
    <text>Help him escape</text>
  </option>
  </options>
     <img>envelope.png</img>
  </textNode>


  <textNode id="38">
  <text>“Three men. One at the front door, two upstairs. They’re all armed.” He lowers his voice. “The one at the door has the keys.”</text>
  <options>
  <option nextText="37">
    <text>“Did you send the letter?”</text>
  </option>

  <option nextText="39">
    <text>Help him escape</text>
  </option>
  </options>
     <img>gun.png</img>
  </textNode>


  <textNode id="39">
  <text>You help him to his feet. “Wait. Don’t call the police. I don’t know who’s on Benjamin’s payroll. Call Edward instead. Tell him to bring help.” He recites a number from memory.</text>
  <options>
  <option nextText="50">
    <text>Call Edward</text>
  </option>
  </options>
     <img>phone.png</img>
  </textNode>


  <textNode id="50">
  <text>The phone rings until the line goes dead. “You may have to find him yourself,” the doctor says. Overhead, a lock clicks. Footsteps start down the stairs.</text>
  <options>
  <option nextText="51">
    <text>Hide behind the door</text>
  </option>

  <option nextText="52">
    <text>Rush out to meet him</text>
  </option>
  </options>
     <img>steps.png</img>
  </textNode>


  <textNode id="51">
  <text>You wait until the door swings inward, then shove it back. The man drops with a cry. His partner comes running. You catch him in the doorway and pin his arm before he can reach his gun.</text>
  <options>
  <option nextText="53">
    <text>“What did Benjamin hire you to do?”</text>
  </option>
  </options>
     <img>man.png</img>
  </textNode>


  <textNode id="52">
  <text>You burst through the door and knock the first man to the floor. His partner runs down the last few steps. You grab him by the jacket and pin him against the wall before he can draw his gun.</text>
  <options>
  <option nextText="53">
    <text>“What did Benjamin hire you to do?”</text>
  </option>
  </options>
     <img>man.png</img>
  </textNode>


  <textNode id="53">
  <text>“Find the old accounts,” he gasps. “Edward kept them in his study. Bribes, unpaid taxes, the lot. Benjamin figured his father would sign a new will to keep those books out of court.” Your phone rings. Edward is calling back.</text>
  <options>
  <option nextText="54">
    <text>Answer the call</text>
  </option>

  <option nextText="55">
    <text>Ignore it and take the evidence</text>
  </option>
  </options>
     <img>phone.png</img>
  </textNode>


  <textNode id="54">
  <text>“Detective, it’s Edward. Have you found my doctor? I sent you the letter. I meant to meet you at two, but the IRS had a few questions for me.” You hear an engine over the line. “I’m on my way. Please wait for me.”</text>
  <options>
  <option nextText="55">
    <text>Leave and report Edward</text>
  </option>

  <option nextText="56">
    <text>Wait for Edward</text>
  </option>
  </options>
     <img>phone.png</img>
  </textNode>


  <textNode id="55">
  <text>You get the doctor out, lock the two men in the basement and collect the records upstairs. You hand everything to the one sheriff you trust. By morning, the villa has burned to the ground. The books are safe. Whatever else was in that house is gone.</text>
  <options>
  <option nextText="-1">
  <text>Reopen the case</text>
  </option>
  </options>
     <img>burning.png</img>
  </textNode>


  <textNode id="56">
  <text>You wait by the basement door. A car pulls up outside. Before the engine cuts out, someone starts shouting. The doctor grips your sleeve. “I know that voice.” You help him up the stairs.</text>
  <options>
  <option nextText="57">
    <text>Step outside with the doctor</text>
  </option>
  </options>
     <img>car.png</img>
  </textNode>


  <textNode id="12">
  <text>Glass tubes and measuring flasks line a shelf in Benjamin’s study. On the desk, a neat stack of papers sits beside a small, ornate box. You can still hear him moving around in the cellar.</text>
  <options>
  <option nextText="15">
    <text>Read the papers</text>
  </option>

  <option nextText="16">
    <text>Examine the box</text>
  </option>
  </options>
     <img>study.png</img>
  </textNode>


  <textNode id="15">
  <text>Tax returns, more tax returns, then a page headed “Estate of Mr. Edward.” You’re halfway down the list of beneficiaries when a stair creaks. You straighten the stack and get back to your seat before Benjamin returns with the cigars.</text>
  <options>
  <option nextText="11">
    <text>Ask who inherits the estate</text>
  </option>

  <option nextText="9">
    <text>Thank him and leave</text>
  </option>
  </options>
     <img>files.png</img>
  </textNode>


  <textNode id="11">
  <text>Benjamin’s smile fades. He takes off his glasses and lays them carefully on the table. “You did my family a great service, Detective. That doesn’t make our affairs any of your business.” He nudges the cigars toward you. “Take them. Please.”</text>
  <options>
  <option nextText="18">
    <text>“Did your father change his will?”</text>
  </option>

  <option nextText="9">
    <text>Take the cigars and leave</text>
  </option>
  </options>
     <img>glasses.png</img>
  </textNode>


  <textNode id="18">
  <text>“You’ve been through my papers, haven’t you?” He looks past you at the study door. “I’m going to ask you once, politely, to leave my house.”</text>
  <options>
  <option nextText="19">
    <text>“What are you afraid I’ll find?”</text>
  </option>

  <option nextText="9">
    <text>Leave while you can</text>
  </option>
  </options>
     <img>door.png</img>
  </textNode>


   <textNode id="19">
  <text>“You really can’t leave it alone, can you?” Benjamin hurls a chair at you. You hit the floor hard. He’s on you before you can get up. Your fingers brush the corner of the cigar box.</text>
  <options>
  <option nextText="24">
    <text>Hit him with the box</text>
    <setState>
    <key>true</key>
    </setState>
  </option>

  <option nextText="25">
    <text>Try to wrestle free</text>
  </option>
  </options>
     <img>cigars.png</img>
  </textNode>


  <textNode id="24">
  <text>You swing the cigar box. Benjamin collapses, and the lid springs open. Beneath the cigars lies an old key. You pocket it and drive to the villa. It’s past two. A light burns in the attic.</text>
  <options>
  <option nextText="13">
    <text>Knock on the front door</text>
  </option>

  <option nextText="14">
    <text>Circle around back</text>
  </option>
  </options>
     <img>villa.png</img>
  </textNode>


  <textNode id="25">
    <text>You manage to free one arm, but Benjamin catches your wrist. The last thing you see is his glasses, still neatly folded on the table.</text>
  <options>
  <option nextText="-1">
  <text>Try again</text>
  </option>
  </options>
    <img>died.png</img>
  </textNode>


  <textNode id="16">
  <text>A hidden catch clicks under your thumb. Inside the box lies a single brass key. Footsteps are coming up the stairs. You have just enough time to close the lid and get back to your seat.</text>
  <options>
  <option nextText="9">
    <text>Pocket the key</text>
    <setState>
    <key>true</key>
    </setState>
  </option>

  <option nextText="9">
    <text>Leave the key inside</text>
  </option>
  </options>
     <img>key.png</img>
  </textNode>


  <textNode id="57">
  <text>Edward’s men have restrained Benjamin and the guard. “You brought my doctor back,” Edward says. “I’ll see that you’re well paid.” He turns to the villa. “My son thought he could use those records against me. By tonight there won’t be a scrap of paper left.” The doctor touches your arm.</text>
  <options>
  <option nextText="64">
    <text>Threaten to expose Edward</text>
  </option>

  <option nextText="65">
    <text>Walk away and keep quiet</text>
  </option>

  <option nextText="66">
    <text>Let the doctor speak</text>
  </option>
  </options>
     <img>Edward.png</img>
  </textNode>


  <textNode id="48">
  <text>Edward and Benjamin are shouting at each other. Men in dark suits hold Benjamin and the guard. The two men from the attic try to run, but they’re caught at the gate. “I sent the letter,” Edward tells you. “The IRS kept me late. Now I know what my son was after. I’m burning this place down, books and all.”</text>
  <options>
  <option nextText="64">
    <text>Threaten to expose Edward</text>
  </option>

  <option nextText="65">
    <text>Walk away and keep quiet</text>
  </option>
  </options>
     <img>Edward.png</img>
  </textNode>


  <textNode id="64">
  <text>“Burn those records and I’ll testify against you.” Edward looks at the men behind you. Before you can turn, they force you to the ground. Your cheek hits the gravel. The voices fade.</text>
  <options>
  <option nextText="-1">
  <text>Try again</text>
  </option>
  </options>
    <img>died.png</img>
  </textNode>


  <textNode id="65">
  <text>You walk away. The next morning, another envelope slides under your office door. Same crest, same red wax. This one is thick with banknotes. There’s no letter inside.</text>
  <options>
  <option nextText="-1">
  <text>Reopen the case</text>
  </option>
  </options>
    <img>money.png</img>
  </textNode>


  <textNode id="66">
  <text>“Edward, when you were ill, you made me promise to tell you the truth, even if it hurt.” The doctor pauses. “It’s your turn.” Edward looks at his son, then hands you the keys to the villa. “Get the books.” The next day, Edward turns himself in and agrees to pay the back taxes and penalties. Benjamin is later convicted of kidnapping and attempted murder. This time, your name makes the front page.</text>
  <options>
  <option nextText="-1">
  <text>Reopen the case</text>
  </option>
  </options>
    <img>newspaper.png</img>
  </textNode>


</textNodes>
`;
