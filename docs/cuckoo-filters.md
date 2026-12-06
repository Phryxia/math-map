# 뻐꾸기 필터

# 개요

**뻐꾸기 필터(cuckoo filter)** 는 원소마다 짧은 지문 하나를 두 칸 가운데 한 칸에 저장해, 원소가 집합에 있는지 적은 메모리로 답하고 원소를 지울 수도 있는 자료구조다. 웹 캐시가 본 주소를 [Bloom 필터](bloom-filters.md)로 기억하면, 캐시에서 빠진 주소를 필터에서 지우려고 비트를 $0$ 으로 되돌리는 순간 그 비트를 함께 쓰던 다른 주소도 "없다" 가 된다. 뻐꾸기 필터는 주소마다 자기 지문을 따로 두므로 그 지문 하나만 지우면 된다.

# 직관

주소를 지우려면 주소마다 자기 몫의 자리가 있어야 한다. [뻐꾸기 해싱](cuckoo-hashing.md)은 주소마다 두 칸을 정하고 그 가운데 한 칸에 주소를 두므로 지우기가 쉽다. 그러나 주소를 그대로 두면 메모리가 주소의 길이에 비례하므로, 주소 대신 주소를 해시한 8 비트 값만 둔다. 이 값을 지문이라 한다.

지문만 두면 뻐꾸기 해싱의 쫓아내기가 막힌다. 칸 $2$ 에서 쫓겨난 지문을 그 주소의 다른 칸으로 보내야 하는데, 다른 칸은 주소를 해시해야 나오고 주소는 남아 있지 않다.

그래서 다른 칸을 지문만으로 정한다. 칸 수를 $8$ 로 두고, 주소 $x$ 의 첫 칸이 $2$, 지문이 $5$, 지문 $5$ 의 해시값이 $6$ 이면 둘째 칸을 $2$ 와 $6$ 의 비트별 배타적 논리합 $2\oplus 6=4$ 로 둔다. 칸 $4$ 에 있는 지문 $5$ 를 쫓아낼 때도 $4\oplus 6=2$ 로 첫 칸이 나온다. 어느 칸에 있든 그 칸 번호와 지문만으로 다른 칸을 계산할 수 있다.

# 정의

## 구조

뻐꾸기 필터는 칸 $m$ 개와 칸마다 지문 $b$ 개를 담는 자리, 해시 함수 $h$ 와 지문 함수 $\mathrm{fp}$ 로 된 자료구조다. $m$ 은 $2$ 의 거듭제곱이고, 지문은 $f$ 비트다. Fan, Andersen, Kaminsky, Mitzenmacher 가 2014 년에 제안했다[^1]. 원소 $x$ 의 지문과 두 칸은 다음과 같다.

$$
\begin{aligned}
\phi &= \mathrm{fp}(x), \cr
i\_1 &= h(x) \bmod m, \cr
i\_2 &= i\_1 \oplus \bigl(h(\phi) \bmod m\bigr)
\end{aligned}
$$

이 규칙을 **부분 키 뻐꾸기 해싱(partial-key cuckoo hashing)** 이라 한다. $i\_2\oplus(h(\phi)\bmod m)=i\_1$ 이므로 두 칸은 서로를 지문으로 가리킨다.

예. 직관 절의 주소 $x$ 는 $m=8$ 에서 $\phi=5$, $i\_1=2$, $h(5)\bmod 8=6$ 이므로 $i\_2=4$ 다.

## 연산

- 질의. $x$ 의 두 칸 가운데 한 칸에 지문 $\phi$ 가 있으면 "있다", 아니면 "없다" 고 답한다.
- 지우기. 두 칸 가운데 지문 $\phi$ 가 있는 칸에서 $\phi$ 하나를 지운다.
- 삽입. 두 칸 가운데 빈 자리가 있으면 $\phi$ 를 둔다. 없으면 두 칸 가운데 하나를 골라 그 칸의 지문 하나를 쫓아내고 $\phi$ 를 두며, 쫓겨난 지문을 그 지문의 다른 칸으로 보낸다. 쫓아내기가 정해진 횟수를 넘으면 필터가 찼다고 보고 실패를 알린다.

```typescript
function insert(table: number[][], b: number, i1: number, i2: number, phi: number, maxKicks: number, h: (v: number) => number): boolean {
  const m = table.length;
  for (const i of [i1, i2]) {
    if (table[i].length < b) {
      table[i].push(phi);
      return true;
    }
  }
  let i = Math.random() < 0.5 ? i1 : i2;
  let cur = phi;
  for (let k = 0; k < maxKicks; k++) {
    const slot = Math.floor(Math.random() * b);
    const old = table[i][slot];
    table[i][slot] = cur;
    cur = old;
    i = i ^ (h(cur) % m); // 쫓겨난 지문의 다른 칸
    if (table[i].length < b) {
      table[i].push(cur);
      return true;
    }
  }
  return false; // 필터가 찼다
}
```

예. $m=8$, $b=1$ 이고 칸 $2$ 에 다른 주소의 지문 $3$ 이 있으며 $h(3)\bmod 8=1$ 이라 하자. $x$ 의 칸 $2$ 와 $4$ 가운데 칸 $4$ 도 차 있어 칸 $2$ 를 고르면, 지문 $3$ 을 쫓아내고 지문 $5$ 를 둔다. 지문 $3$ 의 다른 칸은 $2\oplus 1=3$ 이고, 칸 $3$ 이 비어 있으면 거기에 둔다.

넣지 않은 $y$ 에 "있다" 고 답하는 것을 Bloom 필터와 같이 거짓 양성이라 한다.

# 성질

## 거짓 양성 확률

정리. 지문이 균등하고 독립이라 가정하면 거짓 양성 확률은 다음 이하다[^1].

$$
\varepsilon\le\frac{2b}{2^f}
$$

증명의 요지. 질의는 두 칸의 자리 $2b$ 개에 든 지문과 $\mathrm{fp}(y)$ 를 비교하고, 비교 하나가 우연히 같을 확률은 $2^{-f}$ 이다. 합사건의 확률을 각 확률의 합으로 누르면 위 식이 나온다.

그래서 $\varepsilon$ 을 정하면 지문은 $f\ge\log\_2(1/\varepsilon)+\log\_2(2b)$ 비트면 된다.

## 공간

칸 $m$ 개의 자리 $mb$ 개 가운데 지문이 찬 비율을 적재율 $\alpha$ 라 하면 원소 하나에 드는 비트 수는 $f/\alpha$ 다. 실험에서 $b=4$ 이면 삽입이 실패하기 전까지 $\alpha$ 가 약 95% 에 이르렀다[^1]. 이때 원소 하나에 드는 비트 수는 다음과 같다.

$$
\frac{\log\_2(1/\varepsilon)+3}{0.95}
$$

Bloom 필터는 원소 하나에 $1.44\log\_2(1/\varepsilon)$ 비트를 쓴다. $\varepsilon=0.001$ 이면 Bloom 필터는 약 $14.4$ 비트, 뻐꾸기 필터는 약 $13.6$ 비트이고, $\varepsilon=0.01$ 이면 각각 약 $9.6$ 비트와 $10.1$ 비트다. 한 칸의 지문 $4$ 개를 정렬해 함께 부호화하면 원소마다 $1$ 비트를 더 줄일 수 있고, 원 논문은 이 판이 거짓 양성 확률 3% 미만에서 Bloom 필터보다 적은 공간을 쓴다고 보고했다[^1].

## 지우기의 조건

지우기는 그 원소를 넣은 적이 있을 때만 맞다. 넣지 않은 $y$ 를 지우면 $y$ 와 지문과 칸이 같은 다른 원소의 지문이 지워지고, 그 원소에 "없다" 고 잘못 답한다.

같은 원소를 여러 번 넣으면 같은 지문이 두 칸에 쌓인다. 같은 원소를 $2b$ 번 넘게 넣으면 두 칸의 자리가 그 지문으로 차서 삽입이 실패한다[^1].

## 다시 넣기를 할 수 없음

뻐꾸기 해싱은 쫓아내기가 정해진 횟수를 넘으면 새 해시 함수를 골라 모든 키를 다시 넣는다. 뻐꾸기 필터에는 원소가 남아 있지 않아 새 함수로 지문과 칸을 다시 계산할 수 없다. 그래서 삽입 실패는 필터가 찼다는 신호이고, 더 넣으려면 원소들을 처음부터 다시 받아 더 큰 필터를 만든다.

# 활용

저장 엔진과 캐시에서 Bloom 필터를 쓰던 자리 가운데 원소가 빠지는 경우에 쓴다. 만료되는 캐시 항목의 목록, 지워지는 키의 목록이 그런 예다.

[^1]: B. Fan, D. G. Andersen, M. Kaminsky, M. D. Mitzenmacher, "Cuckoo filter: practically better than Bloom", Proceedings of the 10th ACM International Conference on Emerging Networking Experiments and Technologies (CoNEXT 2014), 75–88.

# 연관 문서

## 선수지식

- [Bloom 필터](bloom-filters.md)
- [뻐꾸기 해싱](cuckoo-hashing.md)

## 더 알아보기

아직 연결한 문서가 없다.

#data_structures #algorithms #probability
