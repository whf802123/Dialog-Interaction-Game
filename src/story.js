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
    <text>“Detective, meet me at the old villa at two. Bring the original photograph of the medicine bottle. Come alone.” No signature. Last month you gave the police a close-up of the label. You pocket the original. A tax investigator’s card is still clipped to the file from last month. You take that too. You have two hours. Where have you seen that seal before?</text>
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
    <text>The villas here stand so far apart that you can barely see one from the next. You park down the road. At the address in the letter, a guard stands on the steps. You hear him say into his phone, “Benjamin, how many more people are you sending?”</text>
    <options>
      <option nextText="22">
        <text>Approach the guard</text>
        <setState>
          <information>true</information>
        </setState>
      </option>
      <option nextText="14">
        <text>Circle around back</text>
        <setState>
          <information>true</information>
        </setState>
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
    <text>The tobacco company’s books show payments missing from its tax returns. Beneath them you spot the villa’s delivery register. “Benjamin wants the delivery page from the morning his father got sick. He says the doctor’s after it too,” one man says. “After a smoke. Coming?”</text>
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
    <text>Halfway through his cigar, one man checks his watch. “Let’s see if our friend feels like talking.” He unlocks the back door. You follow him down a flight of damp stone steps. Behind a second door, a man sits slumped in a chair, wrists cuffed to a radiator. You know that face. It’s Mr. Edward’s doctor.</text>
    <options>
      <option nextText="44">
        <text>Keep quiet and watch</text>
      </option>
    </options>
    <img>steps.png</img>
  </textNode>
  <textNode id="44">
    <text>“Who else has a copy of that delivery page?” The doctor looks straight at you. “Detective, did you bring the photograph?” The man turns. For a moment nobody moves.</text>
    <options>
      <option nextText="61">
        <text>Play along and ask to question him alone</text>
      </option>
      <option nextText="62">
        <text>Dismiss his words and stay undercover</text>
      </option>
    </options>
    <img>doctor.png</img>
  </textNode>
  <textNode id="61">
    <text>“Benjamin hired me to check his story. Leave us alone or explain to him why you didn’t.” The men exchange a look. One tosses you the cuff key. As soon as they leave, the doctor whispers, “I wrote the letter. Benjamin wanted me blamed for the poisoning so his father would strike me from the will. We need the register upstairs.”</text>
    <options>
      <option nextText="47">
        <text>Unlock the cuffs</text>
      </option>
    </options>
    <img>doctor.png</img>
  </textNode>
  <textNode id="62">
    <text>“He’s delirious,” you say, avoiding his eyes. The men leave him cuffed and take you back upstairs. Outside, a car brakes hard. Through the open window you hear a man shout, “Security! Where’s the doctor? His assistant says he missed his check-in.”</text>
    <options>
      <option nextText="48">
        <text>See who’s outside</text>
      </option>
    </options>
    <img>doctor.png</img>
  </textNode>
  <textNode id="41">
    <text>“I’ll catch up on the numbers.” As soon as they leave, you lift the register. A loose page falls out. It lists payments to three tax officials. You have time to take the page and run, or open the register to the morning of the poisoning.</text>
    <options>
      <option nextText="46">
        <text>Take the tax page and leave</text>
      </option>
      <option nextText="69">
        <text>Check the delivery register</text>
      </option>
    </options>
    <img>notebook.png</img>
  </textNode>
  <textNode id="46">
    <text>The tax investigator accepts the page. “Where’s the rest?” That night, fire destroys the villa’s records. The doctor is pulled out alive by Edward’s security team. He leaves you a message: “I asked you to bring one photograph. Did you ever look at it?”</text>
    <options>
      <option nextText="-1">
        <text>Reopen the case</text>
      </option>
    </options>
    <img>burning.png</img>
  </textNode>
  <textNode id="47">
    <text>You free the doctor and text the police your location. “My assistant knows to call security at two fifteen,” he says. A car pulls up. The men hurry to the front gate, leaving the attic empty. You spread the register and the tax records across the table.</text>
    <options>
      <option nextText="70">
        <text>Check the photograph against the register</text>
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
    <text>On a box of cigars. Benjamin gave it to you for solving his father’s poisoning at this very villa. Your photograph tied the bottle to Edward’s doctor. Police arrested him, then released him when the pharmacy’s records cast doubt on your report. You try Benjamin’s number. Disconnected.</text>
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
    <text>By morning the villa is a black shell. The paper says a doctor was rescued from the cellar after his assistant raised the alarm. You take out the old photograph. At the edge of the frame, almost lost in shadow, is a timestamp.</text>
    <options>
      <option nextText="-1">
        <text>Reopen the case</text>
      </option>
    </options>
    <img>burning.png</img>
  </textNode>
  <textNode id="6">
    <text>“Detective! Sorry about the old number.” Benjamin hands you a card with his new one. “I was at the office all day when Father collapsed. By the time I got here, you’d done all the hard work.” He smiles. “What brings you back?”</text>
    <options>
      <option nextText="7">
        <text>Show him the letter</text>
        <setState>
          <alibi>true</alibi>
        </setState>
      </option>
      <option nextText="8">
        <text>Ask about his father</text>
        <setState>
          <alibi>true</alibi>
        </setState>
      </option>
    </options>
    <img>visiting.png</img>
  </textNode>
  <textNode id="7">
    <text>Benjamin reads the line about the photograph twice. “There’s been nobody at that house since Father fell ill.” He reaches for his car keys. “Let’s go together. I’ll call ahead.” Ahead to whom?</text>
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
    <text>“Father’s back at work. He still thinks the world of that doctor. Saved his life years ago, you know.” Benjamin closes the study door. “Did you like the cigars? We only make those for the family.”</text>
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
    <text>You leave Benjamin’s house. At the villa, the drive is empty. A light burns in the attic. You check your watch. Two minutes past two.</text>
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
    <text>The front door opens a few inches. A guard ends a call. “Yes, Benjamin. I’ll check.” He peers through the gap. “Who are you? What do you want?”</text>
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
      <option nextText="14">
        <text>Back away and circle the villa</text>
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
    <text>One rung short of the attic, you hear a man on the phone. “Just tear out the page for that morning. Leave the account books alone.” The ladder creaks. “Someone’s at the window!” You duck before he sees your face. The shutters slam shut.</text>
    <options>
      <option nextText="77">
        <text>Climb down and note his exact words</text>
        <setState>
          <overheard>true</overheard>
        </setState>
      </option>
    </options>
    <img>ladder.png</img>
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
    <text>The man in the chair lifts his head. It’s Edward’s doctor. Last month your photograph put him in police custody. The pharmacy records got him released. Now someone has cuffed him to a radiator. “Did you bring the whole picture?” he whispers.</text>
    <options>
      <option nextText="29">
        <text>Wake the doctor</text>
      </option>
    </options>
    <img>handcuffs.png</img>
  </textNode>
  <textNode id="29">
    <text>“You sent the letter?” He nods. “I used the last of my old stationery from this house. I needed the person who took that photograph. I asked the caretaker to set out the delivery register. He must have tipped off Benjamin. His men were waiting for me in the study. They want to know if I made a copy.”</text>
    <options>
      <option nextText="35">
        <text>Offer your coat and ask about Benjamin</text>
      </option>
    </options>
    <img>doctor.png</img>
  </textNode>
  <textNode id="35">
    <text>“Why would Benjamin care about a delivery?” You wrap your coat around him. “After I saved Edward’s life, he left me his coin collection in his will. Benjamin wanted me convicted so his father would cut me out.” The cuffs scrape against the radiator. “Look at the time in your photo. Then find the book.”</text>
    <options>
      <option nextText="37">
        <text>“Who knows you’re here?”</text>
      </option>
      <option nextText="38">
        <text>“How many men are here?”</text>
      </option>
    </options>
    <img>coat.png</img>
  </textNode>
  <textNode id="37">
    <text>“I had permission to collect my things. I didn’t know who in the family I could trust. My assistant has instructions: if I don’t call by a quarter past two, she’s to alert Edward’s head of security. I trust him.”</text>
    <options>
      <option nextText="38">
        <text>“How many men are here?”</text>
      </option>
      <option nextText="39">
        <text>Call for help</text>
      </option>
    </options>
    <img>envelope.png</img>
  </textNode>
  <textNode id="38">
    <text>“Three hired men. One at the front, two upstairs. The one who brought me down here has the cuff key. He said he’d be back at a quarter past two.”</text>
    <options>
      <option nextText="37">
        <text>“Who knows you’re here?”</text>
      </option>
      <option nextText="39">
        <text>Call for help</text>
      </option>
    </options>
    <img>gun.png</img>
  </textNode>
  <textNode id="39">
    <text>The doctor gives you Edward’s private number. “If he knows what his son’s doing, we’ll hear it in his voice.” You send your location and a request for police assistance first. Then you dial.</text>
    <options>
      <option nextText="50">
        <text>Leave a message if he doesn’t answer</text>
      </option>
    </options>
    <img>phone.png</img>
  </textNode>
  <textNode id="50">
    <text>No answer. You leave a message: “Your doctor is being held in the cellar of the old villa.” A key turns upstairs. The doctor mouths a warning as footsteps come down the stairs.</text>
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
    <text>You take the cuff key and free the doctor. “Benjamin wanted the delivery page gone,” the man says. “The tax books were different. He wanted those intact. Said his father would sign a new will to keep them quiet.” Your phone lights up. Edward is calling back.</text>
    <options>
      <option nextText="54">
        <text>Answer Edward</text>
      </option>
      <option nextText="55">
        <text>Get the doctor out now</text>
      </option>
    </options>
    <img>phone.png</img>
  </textNode>
  <textNode id="54">
    <text>“I just got your message. The doctor’s assistant just called my security chief. We’re nearly there.” Edward hesitates. “Detective, did they get into my accounts?” The doctor points to the study across the hall.</text>
    <options>
      <option nextText="55">
        <text>Leave with the doctor</text>
      </option>
      <option nextText="56">
        <text>Search the study together</text>
      </option>
    </options>
    <img>phone.png</img>
  </textNode>
  <textNode id="55">
    <text>You escort the doctor out to the patrol car and report the kidnapping. That night a fire guts the study. The doctor survives, but there’s no longer a register to compare with your print. You ask to amend your report.</text>
    <options>
      <option nextText="-1">
        <text>Reopen the case</text>
      </option>
    </options>
    <img>burning.png</img>
  </textNode>
  <textNode id="56">
    <text>The doctor slides a finger under the bottom drawer of the study desk. A shallow tray comes loose. Inside lie the delivery register and a set of private accounts. One column lists payments to tax officials. Outside, tires crunch over gravel.</text>
    <options>
      <option nextText="70">
        <text>Compare the register with your print</text>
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
    <text>Under the tax returns lies a draft of Edward’s will. His private collection of gold coins goes to his doctor, “in gratitude for saving my life.” Beside it, in heavy pencil: “If convicted?” A stair creaks. You’re back in your seat when Benjamin returns.</text>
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
    <text>The box catches Benjamin on the temple. He drops to his knees, and an old key falls from beneath the cigars. You grab it and leave. By the time you reach the villa it’s just past two. A light burns in the attic.</text>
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
    <text>Edward’s men have disarmed the guards. Their chief has found the doctor safe. “His assistant raised the alarm at two fifteen.” “My son meant to blackmail me,” Edward says. “Hand over the records. I’ll burn the lot. You’ll be paid for your discretion.” His men close in. Your phone is still in your hand.</text>
    <options>
      <option nextText="64">
        <text>Threaten to testify</text>
      </option>
      <option nextText="65">
        <text>Trade the books for silence</text>
      </option>
    </options>
    <img>Edward.png</img>
  </textNode>
  <textNode id="48">
    <text>Edward’s security team pulls the doctor from the cellar. “I sent for you,” the doctor says as they carry him past. “You were meant to look at the photograph.” Edward holds out his hand. “Give me the books. I’ll make it worth your while.” A guard blocks the gate.</text>
    <options>
      <option nextText="64">
        <text>Threaten to testify</text>
      </option>
      <option nextText="65">
        <text>Take the deal</text>
      </option>
    </options>
    <img>Edward.png</img>
  </textNode>
  <textNode id="64">
    <text>“I’ll testify.” Edward nods. His men take your phone and collect the books. By the time the authorities arrive, the study is ablaze. By morning all you have left is your word against his.</text>
    <options>
      <option nextText="-1">
        <text>Try again</text>
      </option>
    </options>
    <img>died.png</img>
  </textNode>
  <textNode id="65">
    <text>You hand over the books and walk away. The next morning, another envelope slides under your office door. Same crest, same red wax. This one is thick with banknotes. There’s no letter inside.</text>
    <options>
      <option nextText="-1">
        <text>Reopen the case</text>
      </option>
    </options>
    <img>money.png</img>
  </textNode>
  <textNode id="66">
    <text>“Keep the originals. The investigator wants to know what’s on the back of page seven.” Edward sees the reply. “Get my lawyer.” The tax inquiry goes ahead. You withdraw your accusation against the doctor, but the case file still has a blank beside “Who planted the bottle?”</text>
    <options>
      <option nextText="-1">
        <text>Reopen the case</text>
      </option>
    </options>
    <img>newspaper.png</img>
  </textNode>
  <textNode id="69">
    <text>A note from the caretaker marks the page. “Benjamin, the doctor asked me to put this out for him. He’s coming before two.” A muffled cry rises from below. You text the police the address and report a possible hostage.</text>
    <options>
      <option nextText="70">
        <text>Lay the photograph beside the register</text>
      </option>
    </options>
    <img>notebook.png</img>
  </textNode>
  <textNode id="70">
    <text>The pharmacy sent only one parcel that morning. Both clocks used network time. The photograph shows the bottle at 10:08 AM. The delivery entry at 10:26 AM bears Benjamin’s name. What does that establish?</text>
    <options>
      <option nextText="71">
        <text>The label proves the doctor supplied the poison.</text>
      </option>
      <option nextText="72">
        <text>The bottle was there before the delivery.</text>
      </option>
      <option nextText="73">
        <text>The signature proves Benjamin poisoned Edward.</text>
      </option>
    </options>
    <img>case-file.svg</img>
  </textNode>
  <textNode id="71">
    <text>The label bears the doctor’s name. That was enough for you last month. But a name on a label tells you nothing about when the bottle arrived. You check the timestamp again.</text>
    <options>
      <option nextText="70">
        <text>Review the evidence</text>
      </option>
      <option nextText="74">
        <text>Leave the timing unresolved</text>
      </option>
    </options>
    <img>folder.png</img>
  </textNode>
  <textNode id="73">
    <text>Benjamin signed for a parcel. That puts it in his hands, but it doesn’t tell you what he did with it. You draw a line between the two times in your notebook.</text>
    <options>
      <option nextText="70">
        <text>Review the evidence</text>
      </option>
      <option nextText="74">
        <text>Leave the timing unresolved</text>
      </option>
    </options>
    <img>notebook.png</img>
  </textNode>
  <textNode id="72">
    <text>Eighteen minutes. The bottle was beside Edward before the sealed prescription arrived. The delivery driver’s name is on the next line. He could confirm who took it. You photograph the register and the payoff ledger. A car stops outside.</text>
    <options>
      <option nextText="75">
        <text>Send both records and the full photo to the investigator</text>
      </option>
      <option nextText="57">
        <text>Keep the only copies on your phone</text>
      </option>
    </options>
    <img>phone.png</img>
  </textNode>
  <textNode id="74">
    <text>You pocket the register without making a copy. Outside, Edward’s security team has found the doctor. Edward reaches for the book. “You already made one mistake with that photograph. Shall we forget the whole thing?”</text>
    <options>
      <option nextText="64">
        <text>Refuse and threaten to testify</text>
      </option>
      <option nextText="65">
        <text>Accept his offer</text>
      </option>
    </options>
    <img>Edward.png</img>
  </textNode>
  <textNode id="75">
    <text>The tax investigator confirms receipt and asks about page seven. Outside, the doctor is safe with Edward’s security chief. “My assistant made the call,” the doctor says. “And you got my letter.” Edward holds out his hand for the books. “Name your price.”</text>
    <options>
      <option nextText="66">
        <text>Hand him the books and show him the reply</text>
      </option>
      <option nextText="76">
        <text>Ask for money to retract your statement</text>
      </option>
      <option nextText="80">
        <text>Step aside and call Benjamin on his new number</text>
        <requiredState>
          <alibi>true</alibi>
        </requiredState>
      </option>
    </options>
    <img>Edward.png</img>
  </textNode>
  <textNode id="76">
    <text>Edward glances at your phone. “You sent them the books, and now you want me to pay you?” He waves his lawyer over. Your evidence survives. So does a recording of the deal you just tried to make.</text>
    <options>
      <option nextText="-1">
        <text>Reopen the case</text>
      </option>
    </options>
    <img>phone.png</img>
  </textNode>
  <textNode id="77">
    <text>A bolt slides home upstairs. The guard leaves the front steps to check the garden. You have a moment before he comes around the corner.</text>
    <options>
      <option nextText="26">
        <text>Unlock the basement door</text>
        <requiredState>
          <key>true</key>
        </requiredState>
      </option>
      <option nextText="78">
        <text>Meet the guard as if you belong here</text>
      </option>
    </options>
    <img>door.png</img>
  </textNode>
  <textNode id="78">
    <text>“You there. What are you doing out back?” His radio crackles. “Check his orders. What’s he supposed to take?” The guard waits for your answer.</text>
    <options>
      <option nextText="79">
        <text>“One delivery page. The accounts stay here.”</text>
        <requiredState>
          <overheard>true</overheard>
        </requiredState>
      </option>
      <option nextText="30">
        <text>Show him the anonymous letter instead</text>
      </option>
    </options>
    <img>bodyguard.png</img>
  </textNode>
  <textNode id="79">
    <text>“That’s him,” says the voice on the radio. “Send him up.” The two men push the register toward you and go out to check the ladder. One calls back, “Lock up when you leave.” The accounts are still on the table.</text>
    <options>
      <option nextText="69">
        <text>Find the page they wanted destroyed</text>
      </option>
    </options>
    <img>notebook.png</img>
  </textNode>
  <textNode id="80">
    <text>Benjamin picks up. “Did you find what you were looking for?” You turn the register to the signature. His words come back to you: “I was at the office all day.”</text>
    <options>
      <option nextText="81">
        <text>“You signed for the medicine. You poisoned him.”</text>
      </option>
      <option nextText="82">
        <text>“If you were at work all day, who signed your name at the villa?”</text>
      </option>
    </options>
    <img>phone.png</img>
  </textNode>
  <textNode id="81">
    <text>“I signed for a parcel. How does that prove I poisoned my father?” He hangs up. You write down the first four words. That’s the first time he’s admitted taking the delivery. The driver’s number is beneath his signature.</text>
    <options>
      <option nextText="83">
        <text>Call the driver and ask what he remembers</text>
      </option>
      <option nextText="66">
        <text>Skip the interview and hand over the books</text>
      </option>
    </options>
    <img>phone.png</img>
  </textNode>
  <textNode id="82">
    <text>“The caretaker signs for us all the time.” A pause. “Ask the driver. He never got past the iron gate.” You hadn’t mentioned the gate. There’s a number beside the driver’s name.</text>
    <options>
      <option nextText="83">
        <text>Call the driver and ask what he remembers</text>
      </option>
      <option nextText="66">
        <text>Skip the interview and hand over the books</text>
      </option>
    </options>
    <img>phone.png</img>
  </textNode>
  <textNode id="83">
    <text>“I delivered there every Thursday. Benjamin met me at the gate himself. He asked if I could put ten o’clock on the slip. I told him the scanner sets the time.” The driver offers to give a statement and bring the dispatch log.</text>
    <options>
      <option nextText="84">
        <text>Compare the requested time with the photograph</text>
      </option>
      <option nextText="66">
        <text>Leave the timing to the investigators</text>
      </option>
    </options>
    <img>notebook.png</img>
  </textNode>
  <textNode id="84">
    <text>The driver refused to enter 10:00. You check the photograph again. What would those twenty-six minutes have bought Benjamin?</text>
    <options>
      <option nextText="85">
        <text>It would make the delivery appear to precede the photograph.</text>
      </option>
      <option nextText="66">
        <text>It would prove the doctor signed for the parcel.</text>
      </option>
    </options>
    <img>case-file.svg</img>
  </textNode>
  <textNode id="85">
    <text>You send the timeline and the driver’s number to the police, then show Edward the investigator’s reply. “Get my lawyer,” he says. The driver stands by his statement. Police later find the sealed medicine in Benjamin’s study. He admits planting the bottle to frame the doctor over the inheritance. You sign your correction. This time the photograph goes in whole.</text>
    <options>
      <option nextText="-1">
        <text>Reopen the case</text>
      </option>
    </options>
    <img>newspaper.png</img>
  </textNode>
</textNodes>
`;
