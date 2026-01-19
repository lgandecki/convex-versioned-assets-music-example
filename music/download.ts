import pLimit from "p-limit";
import { writeFile, mkdir } from "fs/promises";
import { join } from "path";

const musicFiles = [
  {
    basename: "1-2-liked.mp3",
    url: "https://odyssey-cdn.lgandecki.net/js758vfw046a99ch0kx7zbkrd97xkfa4/1-2-liked.mp3",
  },
  {
    basename: "1-2b.mp3",
    url: "https://odyssey-cdn.lgandecki.net/js7216bnpfjcj2smz34a4w01057xkbbn/1-2b.mp3",
  },
  {
    basename: "1-3.mp3",
    url: "https://odyssey-cdn.lgandecki.net/js75jc054pzd71ajnjy6dw4mnn7xj9nm/1-3.mp3",
  },
  {
    basename: "1-4.mp3",
    url: "https://odyssey-cdn.lgandecki.net/js7eaq2gef2dhp0kk76jvxf0sh7xkjyd/1-4.mp3",
  },
  {
    basename: "10-2.mp3",
    url: "https://odyssey-cdn.lgandecki.net/js72p9sk25pjq8abph655jg5d57xkc4m/10-2.mp3",
  },
  {
    basename: "10-2b.mp3",
    url: "https://odyssey-cdn.lgandecki.net/js7e4h45zsbk75hw37hw88zf8s7xjac8/10-2b.mp3",
  },
  {
    basename: "11-0-liked.mp3",
    url: "https://odyssey-cdn.lgandecki.net/js7eafbs1mv106tn67gvb11tm17xk3z7/11-0-liked.mp3",
  },
  {
    basename: "11-0b-liked.mp3",
    url: "https://odyssey-cdn.lgandecki.net/js7b2ezyp200zm0z8rsx4vsmjn7xk9x1/11-0b-liked.mp3",
  },
  {
    basename: "12-3.mp3",
    url: "https://odyssey-cdn.lgandecki.net/js74yanym91axpdtxcydmb55kh7xknh7/12-3.mp3",
  },
  {
    basename: "12-3b.mp3",
    url: "https://odyssey-cdn.lgandecki.net/js7f6p8sf5q3s3c89fyb7y13jh7xjmnf/12-3b.mp3",
  },
  {
    basename: "13-0.mp3",
    url: "https://odyssey-cdn.lgandecki.net/js712nype8xk97jv4nmgyt4wbh7xj894/13-0.mp3",
  },
  {
    basename: "13-0b.mp3",
    url: "https://odyssey-cdn.lgandecki.net/js7e7tk4xjv043gydcgscte6vs7xjf25/13-0b.mp3",
  },
  {
    basename: "14-0.mp3",
    url: "https://odyssey-cdn.lgandecki.net/js736f4esdcpdxwsw0actfeegd7xjwps/14-0.mp3",
  },
  {
    basename: "14-0b.mp3",
    url: "https://odyssey-cdn.lgandecki.net/js73z7bm01tkyecn221t85ybks7xk5dt/14-0b.mp3",
  },
  {
    basename: "15-3.mp3",
    url: "https://odyssey-cdn.lgandecki.net/js7dtg0xbwdmnn4x83e9nnhbh97xkf41/15-3.mp3",
  },
  {
    basename: "15-3b.mp3",
    url: "https://odyssey-cdn.lgandecki.net/js7ct7ee68eqnhff8h2xdeqwsn7xj8sn/15-3b.mp3",
  },
  {
    basename: "16-4.mp3",
    url: "https://odyssey-cdn.lgandecki.net/js7387ecmqedscs66rg37dae897xjb8e/16-4.mp3",
  },
  {
    basename: "16-4b.mp3",
    url: "https://odyssey-cdn.lgandecki.net/js78332jscv5qq0rg9n71k7yfn7xjqh2/16-4b.mp3",
  },
  {
    basename: "17-4.mp3",
    url: "https://odyssey-cdn.lgandecki.net/js7fb73xmm2v6xgfj217sf79657xjr65/17-4.mp3",
  },
  {
    basename: "17-4b.mp3",
    url: "https://odyssey-cdn.lgandecki.net/js717zq690h0kgsjss4stg5wmx7xkggw/17-4b.mp3",
  },
  {
    basename: "18-4-liked.mp3",
    url: "https://odyssey-cdn.lgandecki.net/js7ajx2cz962y98qky0cvghvc17xjvts/18-4-liked.mp3",
  },
  {
    basename: "18-4b-liked.mp3",
    url: "https://odyssey-cdn.lgandecki.net/js74fkrpm7te0xetfapa36f8617xjx76/18-4b-liked.mp3",
  },
  {
    basename: "19-z-31.mp3",
    url: "https://odyssey-cdn.lgandecki.net/js75yrv86w77wv0sddxqea07t17xkpk7/19-z-31.mp3",
  },
  {
    basename: "2-0.mp3",
    url: "https://odyssey-cdn.lgandecki.net/js7dc9b9dqpwz01zgrb6m9qyqd7xjfb8/2-0.mp3",
  },
  {
    basename: "2-0b.mp3",
    url: "https://odyssey-cdn.lgandecki.net/js72z5ak7dess0r9zr0tw9yjx57xjwnn/2-0b.mp3",
  },
  {
    basename: "2-2.mp3",
    url: "https://odyssey-cdn.lgandecki.net/js7edm95r304gxwfq139rswz597xk05a/2-2.mp3",
  },
  {
    basename: "2-2b.mp3",
    url: "https://odyssey-cdn.lgandecki.net/js77tdsw89skvrfcb333j5j43n7xk2aa/2-2b.mp3",
  },
  {
    basename: "20-4.mp3",
    url: "https://odyssey-cdn.lgandecki.net/js765yvtwf0sprhy07hm6xza4x7xjw9f/20-4.mp3",
  },
  {
    basename: "20-4b.mp3",
    url: "https://odyssey-cdn.lgandecki.net/js7699gxyhpra2erxwdk29c0rx7xk8ak/20-4b.mp3",
  },
  {
    basename: "21-4-liked.mp3",
    url: "https://odyssey-cdn.lgandecki.net/js7f02sca6t2r9rferewankdbn7xj4je/21-4-liked.mp3",
  },
  {
    basename: "21-4b.mp3",
    url: "https://odyssey-cdn.lgandecki.net/js735186xgs4d5dfmswtqwqkfs7xk7j0/21-4b.mp3",
  },
  {
    basename: "22-4-liked.mp3",
    url: "https://odyssey-cdn.lgandecki.net/js74awp23hc2tynvvbhx75421h7xj3d4/22-4-liked.mp3",
  },
  {
    basename: "22-4b.mp3",
    url: "https://odyssey-cdn.lgandecki.net/js70jy2m54265mp6we17jf5zxh7xkkbe/22-4b.mp3",
  },
  {
    basename: "23-4-liked.mp3",
    url: "https://odyssey-cdn.lgandecki.net/js7ad4m6eh79t8sn7eqhg1xr5d7xjvde/23-4-liked.mp3",
  },
  {
    basename: "23-4b.mp3",
    url: "https://odyssey-cdn.lgandecki.net/js7bn1hk4e8f652vacdrrbgbgs7xjkd9/23-4b.mp3",
  },
  {
    basename: "24-4.mp3",
    url: "https://odyssey-cdn.lgandecki.net/js78varc8z8djycq6715jx1q6n7xjz0g/24-4.mp3",
  },
  {
    basename: "24-4b.mp3",
    url: "https://odyssey-cdn.lgandecki.net/js75pjf6ej71epqz3vgs2p757n7xj4j0/24-4b.mp3",
  },
  {
    basename: "25-remaster18-4b.mp3",
    url: "https://odyssey-cdn.lgandecki.net/js7epp7ykz7n71y505vpn4dy9d7xknqb/25-remaster18-4b.mp3",
  },
  {
    basename: "26-4.mp3",
    url: "https://odyssey-cdn.lgandecki.net/js7c5x70yh33ze9mt04r0x80jn7xjtrk/26-4.mp3",
  },
  {
    basename: "26-4b.mp3",
    url: "https://odyssey-cdn.lgandecki.net/js787g1zk6ra48z6tnp7smvms57xjktg/26-4b.mp3",
  },
  {
    basename: "27-0.mp3",
    url: "https://odyssey-cdn.lgandecki.net/js77qnhzbxfgq5ccqynrjge7vd7xjq18/27-0.mp3",
  },
  {
    basename: "27-0b.mp3",
    url: "https://odyssey-cdn.lgandecki.net/js7apecqnfk8amm11s1nsjqmd17xjgyc/27-0b.mp3",
  },
  {
    basename: "28-remaster-b.mp3",
    url: "https://odyssey-cdn.lgandecki.net/js75vzqc32fgbjmbhft978gr0d7xjcvy/28-remaster-b.mp3",
  },
  {
    basename: "28-remaster.mp3",
    url: "https://odyssey-cdn.lgandecki.net/js7amm0pwgfxg5d348mzj3h2z57xj72g/28-remaster.mp3",
  },
  {
    basename: "29-0a.mp3",
    url: "https://odyssey-cdn.lgandecki.net/js7dhr2bv8p34q9kzbrtdtrvt97xjg34/29-0a.mp3",
  },
  {
    basename: "29-0b.mp3",
    url: "https://odyssey-cdn.lgandecki.net/js7ep3d5vrf2rc7z3w53eqkhys7xj98q/29-0b.mp3",
  },
  {
    basename: "3-2.mp3",
    url: "https://odyssey-cdn.lgandecki.net/js76akqnh4hvgqkaar45bzmpgx7xkbh9/3-2.mp3",
  },
  {
    basename: "3-2b.mp3",
    url: "https://odyssey-cdn.lgandecki.net/js7awfjkjkqvchjdtgpah4jy6x7xksqk/3-2b.mp3",
  },
  {
    basename: "30-0a.mp3",
    url: "https://odyssey-cdn.lgandecki.net/js7ff2s3hg6jvtvv2qwah84w497xkw1e/30-0a.mp3",
  },
  {
    basename: "30-0b.mp3",
    url: "https://odyssey-cdn.lgandecki.net/js71s4gs3wz7wz8b204p2fegzh7xkebh/30-0b.mp3",
  },
  {
    basename: "31-2.mp3",
    url: "https://odyssey-cdn.lgandecki.net/js7cbwtcwdy78vhy8qz506n8fd7xjqt0/31-2.mp3",
  },
  {
    basename: "31-2b.mp3",
    url: "https://odyssey-cdn.lgandecki.net/js784qgz5r6h0njhxb7x2f11qx7xk8s8/31-2b.mp3",
  },
  {
    basename: "32-0.mp3",
    url: "https://odyssey-cdn.lgandecki.net/js79favqx4kgmkwsx6q9emy2xh7xkxnn/32-0.mp3",
  },
  {
    basename: "33-0-liked.mp3",
    url: "https://odyssey-cdn.lgandecki.net/js7602jf1mqrytb012tvqrepwh7xjv4k/33-0-liked.mp3",
  },
  {
    basename: "33-0b.mp3",
    url: "https://odyssey-cdn.lgandecki.net/js7bja1n7ymbrdz8p931sxp2bx7xj3w9/33-0b.mp3",
  },
  {
    basename: "34-0.mp3",
    url: "https://odyssey-cdn.lgandecki.net/js78rjd7tqzertekpe3z3hyc2h7xjnft/34-0.mp3",
  },
  {
    basename: "34-0b.mp3",
    url: "https://odyssey-cdn.lgandecki.net/js7dbgfv54rakx0pejpnnhyn157xkj9s/34-0b.mp3",
  },
  {
    basename: "35-0.mp3",
    url: "https://odyssey-cdn.lgandecki.net/js79bb16cxz8eze794b9hkf6fx7xjk02/35-0.mp3",
  },
  {
    basename: "35-0b.mp3",
    url: "https://odyssey-cdn.lgandecki.net/js71y3zwn83tem7fnzjdc7dq8n7xjkv8/35-0b.mp3",
  },
  {
    basename: "36-0.mp3",
    url: "https://odyssey-cdn.lgandecki.net/js7b2ydyzrxrr5a19rw2pms0qd7xkvpf/36-0.mp3",
  },
  {
    basename: "37-0.mp3",
    url: "https://odyssey-cdn.lgandecki.net/js70bz7jeqb33wsww9qn7bb9ah7xke1v/37-0.mp3",
  },
  {
    basename: "37-0b.mp3",
    url: "https://odyssey-cdn.lgandecki.net/js70hfzb05g6f27y7c5myc1yjd7xk8mm/37-0b.mp3",
  },
  {
    basename: "38-0.mp3",
    url: "https://odyssey-cdn.lgandecki.net/js71rxjk9nx1e0b94wpqn5prbh7xkmbf/38-0.mp3",
  },
  {
    basename: "38-0b.mp3",
    url: "https://odyssey-cdn.lgandecki.net/js77tdf8k5pnyqyczhbttjm85h7xjd09/38-0b.mp3",
  },
  {
    basename: "39-0.mp3",
    url: "https://odyssey-cdn.lgandecki.net/js74h1ntp0bq31fb5yajy5n7yd7xkqwk/39-0.mp3",
  },
  {
    basename: "4-2.mp3",
    url: "https://odyssey-cdn.lgandecki.net/js7btzc727kzbvzn8q134sy9ts7xkq9c/4-2.mp3",
  },
  {
    basename: "4-2b.mp3",
    url: "https://odyssey-cdn.lgandecki.net/js79bzwr62b528mrmqr0jhbnc57xkgmz/4-2b.mp3",
  },
  {
    basename: "40-0.mp3",
    url: "https://odyssey-cdn.lgandecki.net/js7146f24skd2hpq47bxa9258h7xj3cv/40-0.mp3",
  },
  {
    basename: "40-0b.mp3",
    url: "https://odyssey-cdn.lgandecki.net/js7anggvn950ggbbjdk76ed3zh7xjzrs/40-0b.mp3",
  },
  {
    basename: "41-0-liked.mp3",
    url: "https://odyssey-cdn.lgandecki.net/js727dtnmpx20bvffd6da6vrg97xj2ed/41-0-liked.mp3",
  },
  {
    basename: "41-0b.mp3",
    url: "https://odyssey-cdn.lgandecki.net/js7fptae1kf0fk89q21kaxgn6x7xkdya/41-0b.mp3",
  },
  {
    basename: "42-0.mp3",
    url: "https://odyssey-cdn.lgandecki.net/js7dfkc3wmbzyhw5ss0kevtkb97xjq7h/42-0.mp3",
  },
  {
    basename: "42-0b.mp3",
    url: "https://odyssey-cdn.lgandecki.net/js700ay92k1zf3cnz5zzf307j17xk0pb/42-0b.mp3",
  },
  {
    basename: "43-0.mp3",
    url: "https://odyssey-cdn.lgandecki.net/js7eyyeg4fhm7jgsr2gv1bmxdx7xjetq/43-0.mp3",
  },
  {
    basename: "43-0b.mp3",
    url: "https://odyssey-cdn.lgandecki.net/js711v98tk1194a4w5z0ckvtxh7xkjpz/43-0b.mp3",
  },
  {
    basename: "44-0.mp3",
    url: "https://odyssey-cdn.lgandecki.net/js7f1anfyxv8h22vn3hz04es517xkekd/44-0.mp3",
  },
  {
    basename: "44-0b.mp3",
    url: "https://odyssey-cdn.lgandecki.net/js7ezgf67z5zynnwqg6w24bxc17xjdej/44-0b.mp3",
  },
  {
    basename: "45-0-liked.mp3",
    url: "https://odyssey-cdn.lgandecki.net/js7bfanyy35c4k3j0cte09pq8h7xkfcx/45-0-liked.mp3",
  },
  {
    basename: "45-0b.mp3",
    url: "https://odyssey-cdn.lgandecki.net/js7abvk52dn6fabjymdewd8w0x7xjp3h/45-0b.mp3",
  },
  {
    basename: "46-0.mp3",
    url: "https://odyssey-cdn.lgandecki.net/js7d1hnnnk4z6b4yhbzhpnd8b97xk16j/46-0.mp3",
  },
  {
    basename: "46-0b.mp3",
    url: "https://odyssey-cdn.lgandecki.net/js709h617gzqsn3pez3d2jhc7h7xk5gv/46-0b.mp3",
  },
  {
    basename: "47-0.mp3",
    url: "https://odyssey-cdn.lgandecki.net/js7d39rtgnrxrrqw91j7zvr0pd7xk6v1/47-0.mp3",
  },
  {
    basename: "5-2.mp3",
    url: "https://odyssey-cdn.lgandecki.net/js7erxxbvcskcmrnbs8kt6dh157xk185/5-2.mp3",
  },
  {
    basename: "5-2b.mp3",
    url: "https://odyssey-cdn.lgandecki.net/js7a8ejzxq70bq32ff6hca4xmh7xj3gt/5-2b.mp3",
  },
  {
    basename: "6-0.mp3",
    url: "https://odyssey-cdn.lgandecki.net/js7ag660qvtaxaqwd1tnezfh057xjday/6-0.mp3",
  },
  {
    basename: "6-0b.mp3",
    url: "https://odyssey-cdn.lgandecki.net/js7bp04m7s1g4chsgadevp4pk97xjpm0/6-0b.mp3",
  },
  {
    basename: "7-0-z-1.mp3",
    url: "https://odyssey-cdn.lgandecki.net/js7ajwsb1dnsb7n3kamchs53fh7xkb25/7-0-z-1.mp3",
  },
  {
    basename: "7-0b-z-1.mp3",
    url: "https://odyssey-cdn.lgandecki.net/js76dhznam8m19wnp7rhbcs1417xket0/7-0b-z-1.mp3",
  },
  {
    basename: "8-0.mp3",
    url: "https://odyssey-cdn.lgandecki.net/js75fcw25rbdn6evvdqc7b05c97xjjd5/8-0.mp3",
  },
  {
    basename: "8-0b.mp3",
    url: "https://odyssey-cdn.lgandecki.net/js7fzsmt20pvyf2dmh3wf5eyeh7xkadd/8-0b.mp3",
  },
  {
    basename: "9-0.mp3",
    url: "https://odyssey-cdn.lgandecki.net/js7fywrwmd8ypy3q0883sjcxp17xkk6a/9-0.mp3",
  },
  {
    basename: "9-0b.mp3",
    url: "https://odyssey-cdn.lgandecki.net/js70n2p6f8ts527sem4c24pdd97xkbzj/9-0b.mp3",
  },
];

const CONCURRENCY = 10;
const OUTPUT_DIR = import.meta.dirname!;

async function downloadFile(
  file: { basename: string; url: string },
  index: number,
  total: number
): Promise<void> {
  const outputPath = join(OUTPUT_DIR, file.basename);

  console.log(`[${index + 1}/${total}] Downloading ${file.basename}...`);

  const response = await fetch(file.url);

  if (!response.ok) {
    throw new Error(
      `Failed to download ${file.basename}: ${response.status} ${response.statusText}`
    );
  }

  const arrayBuffer = await response.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);

  await writeFile(outputPath, buffer);

  console.log(`[${index + 1}/${total}] Saved ${file.basename}`);
}

async function main() {
  console.log(`Starting download of ${musicFiles.length} files...`);
  console.log(`Concurrency: ${CONCURRENCY}`);
  console.log(`Output directory: ${OUTPUT_DIR}\n`);

  await mkdir(OUTPUT_DIR, { recursive: true });

  const limit = pLimit(CONCURRENCY);

  const downloadPromises = musicFiles.map((file, index) =>
    limit(() => downloadFile(file, index, musicFiles.length))
  );

  const results = await Promise.allSettled(downloadPromises);

  const successful = results.filter((r) => r.status === "fulfilled").length;
  const failed = results.filter((r) => r.status === "rejected");

  console.log(`\nDownload complete!`);
  console.log(`Successful: ${successful}/${musicFiles.length}`);

  if (failed.length > 0) {
    console.log(`Failed: ${failed.length}`);
    failed.forEach((f) => {
      if (f.status === "rejected") {
        console.error(`  - ${f.reason}`);
      }
    });
  }
}

main().catch(console.error);
