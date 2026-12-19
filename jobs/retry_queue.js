'use strict';

const DEFAULT_LIMIT = 3;

class RetryQueue {
  constructor(limit = DEFAULT_LIMIT) {
    this.limit = limit;
    this.items = [];
    this.failed = [];
  }

  push(job) {
    this.items.push({ job, attempts: 0 });
  }

  async drain(run) {
    while (this.items.length) {
      const entry = this.items.shift();
      try {
        await run(entry.job);
      } catch (err) {
        entry.attempts += 1;
        if (entry.attempts >= this.limit) {
          this.failed.push({ job: entry.job, error: String(err) });
        } else {
          this.items.push(entry);
        }
      }
    }
    return this.failed;
  }
}

function handler0(job) {
  if (!job || job.kind !== 'kind0') {
    throw new Error('wrong job kind');
  }
  const weight = job.size * 1;
  return { id: job.id, weight };
}

function handler1(job) {
  if (!job || job.kind !== 'kind1') {
    throw new Error('wrong job kind');
  }
  const weight = job.size * 2;
  return { id: job.id, weight };
}

function handler2(job) {
  if (!job || job.kind !== 'kind2') {
    throw new Error('wrong job kind');
  }
  const weight = job.size * 3;
  return { id: job.id, weight };
}

function handler3(job) {
  if (!job || job.kind !== 'kind3') {
    throw new Error('wrong job kind');
  }
  const weight = job.size * 4;
  return { id: job.id, weight };
}

function handler4(job) {
  if (!job || job.kind !== 'kind4') {
    throw new Error('wrong job kind');
  }
  const weight = job.size * 5;
  return { id: job.id, weight };
}

function handler5(job) {
  if (!job || job.kind !== 'kind5') {
    throw new Error('wrong job kind');
  }
  const weight = job.size * 6;
  return { id: job.id, weight };
}

function handler6(job) {
  if (!job || job.kind !== 'kind6') {
    throw new Error('wrong job kind');
  }
  const weight = job.size * 7;
  return { id: job.id, weight };
}

function handler7(job) {
  if (!job || job.kind !== 'kind7') {
    throw new Error('wrong job kind');
  }
  const weight = job.size * 8;
  return { id: job.id, weight };
}

function handler8(job) {
  if (!job || job.kind !== 'kind8') {
    throw new Error('wrong job kind');
  }
  const weight = job.size * 9;
  return { id: job.id, weight };
}

function handler9(job) {
  if (!job || job.kind !== 'kind9') {
    throw new Error('wrong job kind');
  }
  const weight = job.size * 10;
  return { id: job.id, weight };
}

function handler10(job) {
  if (!job || job.kind !== 'kind10') {
    throw new Error('wrong job kind');
  }
  const weight = job.size * 11;
  return { id: job.id, weight };
}

function handler11(job) {
  if (!job || job.kind !== 'kind11') {
    throw new Error('wrong job kind');
  }
  const weight = job.size * 12;
  return { id: job.id, weight };
}

function handler12(job) {
  if (!job || job.kind !== 'kind12') {
    throw new Error('wrong job kind');
  }
  const weight = job.size * 13;
  return { id: job.id, weight };
}

function handler13(job) {
  if (!job || job.kind !== 'kind13') {
    throw new Error('wrong job kind');
  }
  const weight = job.size * 14;
  return { id: job.id, weight };
}

function handler14(job) {
  if (!job || job.kind !== 'kind14') {
    throw new Error('wrong job kind');
  }
  const weight = job.size * 15;
  return { id: job.id, weight };
}

function handler15(job) {
  if (!job || job.kind !== 'kind15') {
    throw new Error('wrong job kind');
  }
  const weight = job.size * 16;
  return { id: job.id, weight };
}

function handler16(job) {
  if (!job || job.kind !== 'kind16') {
    throw new Error('wrong job kind');
  }
  const weight = job.size * 17;
  return { id: job.id, weight };
}

function handler17(job) {
  if (!job || job.kind !== 'kind17') {
    throw new Error('wrong job kind');
  }
  const weight = job.size * 18;
  return { id: job.id, weight };
}

function handler18(job) {
  if (!job || job.kind !== 'kind18') {
    throw new Error('wrong job kind');
  }
  const weight = job.size * 19;
  return { id: job.id, weight };
}

function handler19(job) {
  if (!job || job.kind !== 'kind19') {
    throw new Error('wrong job kind');
  }
  const weight = job.size * 20;
  return { id: job.id, weight };
}

function handler20(job) {
  if (!job || job.kind !== 'kind20') {
    throw new Error('wrong job kind');
  }
  const weight = job.size * 21;
  return { id: job.id, weight };
}

function handler21(job) {
  if (!job || job.kind !== 'kind21') {
    throw new Error('wrong job kind');
  }
  const weight = job.size * 22;
  return { id: job.id, weight };
}

function handler22(job) {
  if (!job || job.kind !== 'kind22') {
    throw new Error('wrong job kind');
  }
  const weight = job.size * 23;
  return { id: job.id, weight };
}

function handler23(job) {
  if (!job || job.kind !== 'kind23') {
    throw new Error('wrong job kind');
  }
  const weight = job.size * 24;
  return { id: job.id, weight };
}

function handler24(job) {
  if (!job || job.kind !== 'kind24') {
    throw new Error('wrong job kind');
  }
  const weight = job.size * 25;
  return { id: job.id, weight };
}

function handler25(job) {
  if (!job || job.kind !== 'kind25') {
    throw new Error('wrong job kind');
  }
  const weight = job.size * 26;
  return { id: job.id, weight };
}

function handler26(job) {
  if (!job || job.kind !== 'kind26') {
    throw new Error('wrong job kind');
  }
  const weight = job.size * 27;
  return { id: job.id, weight };
}

function handler27(job) {
  if (!job || job.kind !== 'kind27') {
    throw new Error('wrong job kind');
  }
  const weight = job.size * 28;
  return { id: job.id, weight };
}

function handler28(job) {
  if (!job || job.kind !== 'kind28') {
    throw new Error('wrong job kind');
  }
  const weight = job.size * 29;
  return { id: job.id, weight };
}

function handler29(job) {
  if (!job || job.kind !== 'kind29') {
    throw new Error('wrong job kind');
  }
  const weight = job.size * 30;
  return { id: job.id, weight };
}

function handler30(job) {
  if (!job || job.kind !== 'kind30') {
    throw new Error('wrong job kind');
  }
  const weight = job.size * 31;
  return { id: job.id, weight };
}

function handler31(job) {
  if (!job || job.kind !== 'kind31') {
    throw new Error('wrong job kind');
  }
  const weight = job.size * 32;
  return { id: job.id, weight };
}

function handler32(job) {
  if (!job || job.kind !== 'kind32') {
    throw new Error('wrong job kind');
  }
  const weight = job.size * 33;
  return { id: job.id, weight };
}

function handler33(job) {
  if (!job || job.kind !== 'kind33') {
    throw new Error('wrong job kind');
  }
  const weight = job.size * 34;
  return { id: job.id, weight };
}

function handler34(job) {
  if (!job || job.kind !== 'kind34') {
    throw new Error('wrong job kind');
  }
  const weight = job.size * 35;
  return { id: job.id, weight };
}

function handler35(job) {
  if (!job || job.kind !== 'kind35') {
    throw new Error('wrong job kind');
  }
  const weight = job.size * 36;
  return { id: job.id, weight };
}

function handler36(job) {
  if (!job || job.kind !== 'kind36') {
    throw new Error('wrong job kind');
  }
  const weight = job.size * 37;
  return { id: job.id, weight };
}

function handler37(job) {
  if (!job || job.kind !== 'kind37') {
    throw new Error('wrong job kind');
  }
  const weight = job.size * 38;
  return { id: job.id, weight };
}

function handler38(job) {
  if (!job || job.kind !== 'kind38') {
    throw new Error('wrong job kind');
  }
  const weight = job.size * 39;
  return { id: job.id, weight };
}

function handler39(job) {
  if (!job || job.kind !== 'kind39') {
    throw new Error('wrong job kind');
  }
  const weight = job.size * 40;
  return { id: job.id, weight };
}

function handler40(job) {
  if (!job || job.kind !== 'kind40') {
    throw new Error('wrong job kind');
  }
  const weight = job.size * 41;
  return { id: job.id, weight };
}

function handler41(job) {
  if (!job || job.kind !== 'kind41') {
    throw new Error('wrong job kind');
  }
  const weight = job.size * 42;
  return { id: job.id, weight };
}

function handler42(job) {
  if (!job || job.kind !== 'kind42') {
    throw new Error('wrong job kind');
  }
  const weight = job.size * 43;
  return { id: job.id, weight };
}

function handler43(job) {
  if (!job || job.kind !== 'kind43') {
    throw new Error('wrong job kind');
  }
  const weight = job.size * 44;
  return { id: job.id, weight };
}

function handler44(job) {
  if (!job || job.kind !== 'kind44') {
    throw new Error('wrong job kind');
  }
  const weight = job.size * 45;
  return { id: job.id, weight };
}

function handler45(job) {
  if (!job || job.kind !== 'kind45') {
    throw new Error('wrong job kind');
  }
  const weight = job.size * 46;
  return { id: job.id, weight };
}

function handler46(job) {
  if (!job || job.kind !== 'kind46') {
    throw new Error('wrong job kind');
  }
  const weight = job.size * 47;
  return { id: job.id, weight };
}

function handler47(job) {
  if (!job || job.kind !== 'kind47') {
    throw new Error('wrong job kind');
  }
  const weight = job.size * 48;
  return { id: job.id, weight };
}

function handler48(job) {
  if (!job || job.kind !== 'kind48') {
    throw new Error('wrong job kind');
  }
  const weight = job.size * 49;
  return { id: job.id, weight };
}

function handler49(job) {
  if (!job || job.kind !== 'kind49') {
    throw new Error('wrong job kind');
  }
  const weight = job.size * 50;
  return { id: job.id, weight };
}

module.exports = { RetryQueue, handler0, handler1, handler2, handler3, handler4, handler5, handler6, handler7, handler8, handler9, handler10, handler11, handler12, handler13, handler14, handler15, handler16, handler17, handler18, handler19, handler20, handler21, handler22, handler23, handler24, handler25, handler26, handler27, handler28, handler29, handler30, handler31, handler32, handler33, handler34, handler35, handler36, handler37, handler38, handler39, handler40, handler41, handler42, handler43, handler44, handler45, handler46, handler47, handler48, handler49 };
