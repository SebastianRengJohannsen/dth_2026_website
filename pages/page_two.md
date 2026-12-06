# The advantages of open source software

Most people think of free first, but price is the least interesting advantage. The thing that defines open source is that anyone can learn from the code, use it, share and improve it. Below I list four advantages that make open source software what it is.

## You can check it
Because the code can be read, a researcher or a municipality can see what a tool really does instead of blindly trusting a company's word; and then fixing or adapting if needed.

## It can outlive its owner
An example of this: When Oracle bought Sun Microsystems in 2010, volunteers were scared that [OpenOffice.org](http://openoffice.org) would be abandoned, so they forked it as LibreOffice under a new non-profit called The Document Foundation. Without open access to the code, that rescue would not have been possible.

## It gives independence
In 2025 The Ministry of Digital Affairs started testing LibreOffice in order to reduce dependence on foreign tech providers and boost digital sovereignty. Testers reported, however, that problems such as blank files and hard-to-accept tracked changes, and the pilot ended after the government was reorganized. So open source makes independence possible, but it needs lasting commitment.

## It helps students
I can install LibreOffice on any computer without a licence.

## Sources
Open Source Initiative. [The Open Source AI Definition 1.0](https://opensource.org/deepdive)

Opensource.com (2023). [A brief history of LibreOffice](https://opensource.com/article/23/2/libreoffice-history)

Interoperable Europe (2025). [Denmark's Ministry for Digital Affairs pilot test for LibreOffice](https://interoperable-europe.ec.europa.eu/node/731130)

TechSpot. [Denmark gives up replacing Microsoft Office for now](https://www.techspot.com/news/114327-denmark-gives-up-replacing-microsoft-office-now.html)

It's FOSS (2026). [Denmark's Collabora pilot was never the Microsoft replacement it was made out to be](https://itsfoss.com/news/denmark-collabora-pilot-update/)

# The disadvantages of open source software

Free to download doesn't mean free to make. Someone still spends time and money building and maintaining the software, and that someone is probably an unpaid volunteer. Most disadvantages grow from this.

## Underfunding
Before the Heartbleed bug in 2014, OpenSSL, which protects millions of websites, received only about $2000 a year in donations, and only one person worked on it full time.

## Tired maintainers
In 2024 a backdoor was found in xz Utils, which is a compression library found in many Linux distributions. The original maintainer had handed much of the control to a co-maintainer who turned out to be an attacker. It was discovered later by chance. All in all, one persons exhaustion became a security risk for a LOT of Linux users.

## Fragile adoption
The city of Munich spent a decade moving to its own Linux system, LiMux, but later decided to go back to Windows. One project's lesson was that such a switch needs political backing to succeed.

## Different viewpoints
For a volunteer maintainer, the cost is pressure and unpaid work. For a municipality, it is migration effort and the risk that support disappears. For a researcher or a student, a tool might be abandoned halfway through a thesis. This is why you need to check the activity of an open source project before relying on it.

CACM (2014). [Heartbleed bug provokes open source soul-searching](https://cacm.acm.org/?p=224984)

Wikipedia. [Core Infrastructure Initiative](https://en.wikipedia.org/wiki/Core_Infrastructure_Initiative)

Daily.dev (2024). [XZ Backdoor: The full story in one place](https://daily.dev/blog/xz-backdoor-the-full-story-in-one-place/)

Interoperable Europe (2024). [Munich's long history with open source in public administration](https://interoperable-europe.ec.europa.eu/node/707462)

PCWorld (2013). [Moving a city to Linux needs political backing, says Munich project leader](https://www.pcworld.com/article/443100/moving-a-city-to-linux-needs-political-backing-says-munich-project-leader.html)

# Praat: an open source project for linguistics

Praat is a program designed for doing phonetics by computer. It is able to record speech, draw spectrograms, measure pitch and formants, and label sound files. It was made by the Dutch Paul Boersma and David Weenink at the University of Amsterdam, and the first version released in 1992.

## How it would help in a linguistics major
If I wanted to compare how speakers pronounce the same vowel, I could annotate each recording using a TextGrid and then run a script that extracts the first and second formants of every marked vowel, instead of having to do this by hand.

## The five checks
License: The README file says most of the code is under the GNU GPL (General Public License). A lot of software libraries that are included in Praat have different licenses. So one is allowed to use, study, change and share it, but changed versions that someone shares, has to stay open.

Last change: The last commit was made on the 1st of December 2026.

People: In the history, Boersma and Weenink wrote most of the code, and a third developer called Anastasia Shchupak is active. In total, 16 names appear in the contributor list.

Questions: There are 54 open issues, and 240 closed ones. It seems most issues get answered, but some don't.

Money: The acknowledgements found on GitHub list funding in the past, for example from the Dutch Language Union (2006-2008) and the Stichting Spraaktechnologie (2014-2016). I was unable to confirm who funds it at the moment, only that it is maintained and hosted by the University of Amsterdam.

## Verdict
I would rely on Praat for a thesis on phonetics, because it is actively updated, open under the GPL, and I am able to export measurements as plain text. The risk is, however, that development currently relies on quite a few people and funding seems unclear. The mere age of the tool is an advantage, as history has proven it to be reliable. I could leave it if I had to, since annotations made can be saved as TextGrid files that other tools can read.

Praat website. [Praat: doing phonetics by computer](https://www.fon.hum.uva.nl/praat/)

Praat repository. [github.com/praat/praat](https://github.com/praat/praat) (README, section 2.1, and commit history, accessed 4th of December 2026)

Praat manual. [Acknowledgments](https://www.fon.hum.uva.nl/praat/manual/Acknowledgments.html)

Ecosyste.ms. [Issues for praat/praat](https://issues.ecosyste.ms/hosts/GitHub/repositories/praat%2Fpraat)

Wikipedia. [Praat](https://en.wikipedia.org/wiki/Praat)
