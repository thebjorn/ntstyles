<!-- 
 @component Lorem 

A lorem ipsum generator that takes in the number of paragraphs, and approximate 
words per paragraph, and returns a string of lorem ipsum text.
 
-->
<script module>
    const lorem_short = [
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
        'Nullam sit amet diam a risus rutrum auctor tristique et leo.',
        'Integer at dolor finibus leo sollicitudin dapibus.',
        'Aenean vitae risus a ipsum faucibus gravida.',
        'Aliquam congue nisl eget enim egestas, quis vehicula nisl interdum.',
        'Mauris vitae purus euismod, convallis ligula quis, placerat dui.',
        'Sed blandit mi vitae elit lobortis ultricies.',
        'Quisque commodo turpis a odio iaculis, a tempor orci vulputate.',
        'Curabitur faucibus nisl at nisl dapibus rutrum.',
        'Praesent eu lectus eu mauris ultrices convallis vitae eget mauris.',
        'Duis cursus justo in felis eleifend sagittis.',
        'Sed rutrum nisi eget mi porttitor dignissim.',
        'Donec ac risus id augue lacinia aliquam.',
        'Pellentesque nec felis gravida, accumsan nunc dictum, commodo magna.',
        'Sed molestie neque in blandit pulvinar.',
    ]

    const lorem_paragraphs = [
        'Mauris ullamcorper, mauris at mollis consequat, dui metus convallis metus, interdum sodales turpis lacus tempor purus. Vivamus eu elit eu felis convallis ultrices quis nec massa. Vivamus semper mattis velit, ac varius lorem eleifend sit amet. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Cras arcu turpis, ullamcorper iaculis venenatis sit amet, finibus sed tortor. Nullam vel mattis urna, et sollicitudin nisl. Fusce vitae mi vel neque tincidunt ultrices. Maecenas sed dolor sapien. Sed a porta dolor, id volutpat sem. Fusce sagittis rutrum lacus in varius. Ut ut tempor odio, et pulvinar ipsum. Integer sed blandit dolor, vel consectetur sem. Integer a turpis eu velit euismod vehicula non eu nunc. Vestibulum iaculis justo velit, sed pretium nibh vehicula in. Donec iaculis accumsan turpis, id porttitor ex scelerisque eget.',
        'Sed pellentesque enim at tincidunt gravida. Mauris id orci rutrum, maximus ante eu, tincidunt ex. In bibendum nunc id placerat sollicitudin. Morbi pharetra accumsan sapien ac accumsan. Aenean laoreet aliquam mattis. Cras varius mattis purus sed lobortis. Maecenas a bibendum metus. Etiam vel ante sed neque faucibus auctor quis eu massa. Interdum et malesuada fames ac ante ipsum primis in faucibus. Cras et massa maximus odio blandit facilisis sed quis tortor. Phasellus in leo velit.',
        'Cras mauris justo, commodo et metus ac, vestibulum vulputate quam. Integer eget pellentesque tortor. Vivamus sit amet felis eget nisi suscipit ultricies vel vel orci. Aenean porta sit amet ipsum a mattis. Mauris auctor porta dui. Nulla enim purus, viverra eget pellentesque non, iaculis a mi. Cras dui dui, semper eget massa a, maximus ultricies ipsum. Maecenas tempor lectus nec nisl interdum tempor. Aenean est nunc, ultrices non elit at, consectetur sollicitudin metus. Donec sollicitudin dictum risus in convallis. Aenean in augue porttitor, condimentum lectus sodales, faucibus metus. Ut justo purus, lobortis non lacinia ut, tincidunt quis massa.',
        'Donec hendrerit diam ipsum, ut varius elit auctor ut. Cras aliquam justo ex, eu scelerisque est iaculis in. Nam vel purus vel magna suscipit fermentum id sit amet nulla. Curabitur posuere, est et lobortis ullamcorper, arcu justo malesuada eros, eget vulputate lacus nisi sed turpis. Mauris sodales imperdiet scelerisque. Praesent placerat pharetra fringilla. Ut fringilla eros in dui sodales lobortis. Proin maximus dui in urna ullamcorper, a viverra lectus consequat.',
        'Vestibulum non sem laoreet, egestas justo at, feugiat ligula. Aenean tempor scelerisque ligula, sed efficitur leo fringilla eget. Quisque congue odio aliquet auctor sagittis. In hac habitasse platea dictumst. Pellentesque eget velit et tellus pulvinar consectetur sed a ligula. Praesent auctor lacus quis ipsum dignissim, et porta nunc facilisis. Nullam erat massa, hendrerit sit amet gravida placerat, ultricies ac ipsum. Curabitur et neque non purus tempus lacinia ac id justo. Fusce tristique urna ex, molestie sagittis urna suscipit sed. Maecenas sed semper purus. Integer mauris neque, hendrerit a sapien sed, maximus ultrices lacus. Vestibulum quis luctus tortor, id tristique libero. Maecenas posuere nibh nec pulvinar vestibulum. Cras eros velit, faucibus ut lorem id, aliquam ornare arcu.',
        'Praesent tincidunt nulla at metus dignissim tempus. Duis gravida, felis eget suscipit pharetra, libero metus ultrices nisi, quis sollicitudin erat arcu ut sapien. Praesent eu eros vel ligula aliquet interdum. Duis vehicula laoreet massa id iaculis. Sed eleifend dolor non sapien cursus, nec dictum justo aliquam. Sed suscipit eros lectus, tempus malesuada quam scelerisque quis. Donec auctor, libero vitae rhoncus congue, urna dolor elementum augue, volutpat finibus justo tellus eu dui. Nunc at tellus sem. Donec vitae urna turpis. Sed eget turpis lobortis, sodales ligula nec, mollis ligula. Nullam volutpat orci id arcu feugiat, vel egestas orci scelerisque. Mauris bibendum dolor nec pretium cursus.',
        'Mauris facilisis cursus nulla nec tempus. Nunc sit amet ipsum volutpat dui cursus interdum volutpat vel risus. Aliquam lacus enim, vehicula posuere mattis tincidunt, viverra eu libero. Cras luctus dui nisl, at semper sapien tincidunt at. Ut fermentum, enim sed pharetra faucibus, nisl est aliquet urna, sed mattis dui sem non mauris. Proin semper eleifend sem, sit amet dignissim eros mollis aliquet. Mauris euismod ipsum vulputate velit dapibus pharetra. Ut commodo nec mi nec scelerisque. Cras venenatis ultrices vestibulum. Vivamus luctus in quam at convallis. Praesent suscipit rutrum faucibus. Aenean nec quam aliquam, faucibus velit sed, suscipit diam. Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Aenean non neque ut elit tincidunt pretium.',
        'Pellentesque vitae mi ac magna vehicula venenatis sed vel sapien. Praesent varius quam vitae finibus sodales. Pellentesque posuere aliquam ipsum, in aliquam magna aliquet sed. Suspendisse dapibus vulputate felis non cursus. Etiam vitae justo sed ligula volutpat pharetra vitae in magna. Nunc posuere mollis condimentum. Suspendisse potenti. Aliquam fermentum velit ex, vel ultricies diam faucibus vel. Fusce elit velit, consequat sed maximus eu, vehicula non tellus. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Sed mattis nisi quam, non sodales purus laoreet nec.',
        'Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Curabitur dapibus ex lectus, in efficitur metus fringilla a. Maecenas at velit consequat, condimentum leo sodales, condimentum nibh. Proin semper lobortis enim, in mollis augue porta et. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer et sagittis nulla. Sed congue turpis a lectus faucibus, nec auctor tortor rutrum. Donec eget velit nibh. Aliquam augue dolor, eleifend vitae sollicitudin et, sollicitudin et ligula. Vestibulum luctus, tellus tempus bibendum dictum, nisi sem fringilla velit, euismod efficitur lectus est faucibus mauris. Aenean quis efficitur ex, sed vehicula libero. Sed auctor pulvinar libero, vitae lacinia metus efficitur vitae. Aenean sed magna nec odio convallis gravida sit amet ac augue. Morbi gravida nulla id facilisis aliquam.',
        'Fusce laoreet condimentum sem, eu convallis arcu elementum sodales. Pellentesque varius interdum diam porta fringilla. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce elementum augue sapien, vel bibendum risus bibendum a. Morbi luctus tellus vitae quam suscipit ornare. Morbi elementum finibus pretium. Mauris convallis id ipsum ut dignissim. Proin consequat, massa et condimentum feugiat, arcu orci egestas ipsum, in volutpat quam erat vel nisi. Aliquam tincidunt, ipsum vel sollicitudin mattis, ex odio tincidunt ipsum, eu interdum odio risus et ante. Maecenas eleifend, nibh sed scelerisque pellentesque, nunc mi aliquam velit, ut accumsan felis orci vitae velit. In ac cursus risus.',
        'Nulla eget sodales nibh. Aenean vel massa eu justo congue ullamcorper. Ut finibus tempus dui non facilisis. Proin odio lorem, vulputate id dapibus vitae, pulvinar ac metus. Suspendisse viverra massa lorem, a euismod neque efficitur sit amet. Sed nibh justo, congue eu bibendum euismod, pulvinar sed metus. Etiam arcu dui, finibus aliquam dui pretium, laoreet rutrum turpis. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Morbi ullamcorper volutpat augue, in fermentum ante maximus nec. Nullam commodo neque quis tortor faucibus, at rhoncus ante vestibulum. Aliquam laoreet tortor ex, vel suscipit ex gravida ac. Nunc nec lacus placerat, euismod metus quis, porttitor diam. Interdum et malesuada fames ac ante ipsum primis in faucibus. Fusce maximus lectus elementum, elementum dui vestibulum, porttitor orci. Aenean enim lorem, laoreet id eleifend sit amet, tempus molestie mi. Ut rhoncus, urna sodales faucibus eleifend, mi nisi placerat lectus, imperdiet ultrices felis dolor a nibh.',
        'Fusce posuere, velit non facilisis dictum, ipsum diam malesuada ex, id ornare eros libero nec neque. Nullam ornare enim non lorem gravida, in vehicula mi fringilla. Nullam sagittis vel tortor ac pulvinar. In sapien nunc, tempor non varius ac, sodales eu lacus. Nam turpis nibh, blandit ac dapibus eget, porttitor id enim. Mauris aliquam, leo quis tincidunt tristique, elit justo bibendum sapien, tempor dictum elit elit nec dolor. Integer pretium ante ut nisi facilisis, in tristique urna sagittis. Ut mattis, odio ut porttitor cursus, felis massa feugiat eros, et scelerisque felis justo ut est. Quisque quis quam gravida, lobortis lacus non, imperdiet dolor. Nam iaculis eget erat pellentesque luctus. Proin nec quam non quam tincidunt dignissim eget quis enim. Donec posuere congue fermentum. Phasellus imperdiet posuere aliquam. Suspendisse augue diam, vulputate vel rhoncus eu, luctus nec sapien. Proin id neque nibh.',
        'Donec lacinia justo in odio iaculis, id blandit lacus sodales. Nam pulvinar posuere turpis nec viverra. Sed fringilla eros nec congue pharetra. Cras posuere nec nulla ac egestas. Aenean condimentum sollicitudin ligula in commodo. Nulla a odio in augue maximus pellentesque. Maecenas cursus augue posuere quam facilisis ornare. Nam quis dolor vitae mauris fringilla ultrices. Donec mi metus, maximus malesuada ultricies vel, posuere ut magna. Integer eget varius ante, fermentum consequat elit. Pellentesque lacinia nibh lorem. Nam sodales ornare erat non convallis. Aenean molestie sollicitudin libero egestas iaculis. Maecenas consectetur, erat at finibus lacinia, lacus neque convallis mi, ut imperdiet orci nunc vitae nunc. Vestibulum ornare sapien vitae ullamcorper facilisis.',
        'Sed interdum dignissim tellus, laoreet placerat libero laoreet nec. Donec nec massa lobortis, congue sem interdum, varius sapien. Nam ultricies cursus dui suscipit iaculis. Nunc gravida fringilla erat, sit amet aliquet lacus vulputate at. Aenean pharetra finibus odio quis imperdiet. Pellentesque et tincidunt massa, nec fermentum ligula. Vestibulum eu erat at lorem bibendum fermentum. Donec vitae erat congue, blandit leo at, cursus ipsum. Fusce eu consequat felis, eu egestas ligula. Nullam tincidunt dapibus turpis sodales lacinia. Vivamus sit amet volutpat velit. Etiam ultrices eleifend quam, pulvinar finibus dui fringilla in. Pellentesque sit amet urna scelerisque, fringilla diam at, rhoncus arcu. Ut tincidunt ipsum vehicula ipsum fermentum tincidunt. Pellentesque nec massa commodo, vehicula ex a, pulvinar nunc.',
        'Proin id aliquet lectus, sit amet dapibus quam. Duis rutrum libero et risus porttitor tempus. Duis ex dui, vulputate quis malesuada vitae, iaculis a elit. Maecenas sapien justo, vestibulum ut suscipit sit amet, vestibulum et orci. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Mauris a consectetur orci. Maecenas malesuada nunc tincidunt, pulvinar quam quis, commodo ligula. Vestibulum et mauris sit amet neque sodales mattis. Aliquam erat volutpat. Suspendisse sodales euismod diam, non ornare lacus rhoncus a. Quisque ac efficitur mauris. Ut aliquet massa lorem, ac commodo ligula dictum at. Morbi sem felis, varius id ante ac, mollis egestas risus. Pellentesque lobortis elementum maximus. Nam venenatis elementum interdum.',
]

</script>
<script lang="ts">
    import { random, randint } from './random';
    let { paragraphs = 1, words = 10 } = $props();

    function generate_lorem(paragraphs: number, words: number) {
        return Array.from({ length: paragraphs }, () => {
            // a "random" number close to words
            const range = .2  // within 20% of `words`
            const min_words = Math.floor(words * (1 - range));
            const max_words = Math.floor(words * (1 + range));
            const random_words = randint(min_words, max_words)
            // console.log("random_words:n", random_words)

            const corpus = random_words < 110 ? lorem_short : lorem_paragraphs;
            let sentence = '';

            while (sentence.split(' ').length < random_words) {
                const corpus_size = corpus.length;
                const corpus_index = randint(corpus_size - 1);
                // console.log("corpus_index:n", corpus_index, 'of', corpus_size)
                const line = corpus[corpus_index];

                sentence += line.split(' ').slice(0, random_words).join(' ') + '.';
            }
            return sentence.replace(/\.+/g, '. ')
        });
    }

    let text = $derived(generate_lorem(paragraphs, words));
</script>

{#each text as paragraph}
    <p>{paragraph}</p>
{/each}
