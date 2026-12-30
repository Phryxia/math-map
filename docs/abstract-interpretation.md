# 추상해석

# 개요

**추상해석(abstract interpretation)** 은 프로그램을 실제로 돌리지 않고 실행 결과를 근사하되, 근사가 항상 한쪽으로만 틀리게 하는 정적 분석(static analysis)의 틀이다. 예로 변수 $x$ 를 $2$ 에서 시작해 반복문 안에서 바꾼 뒤 길이 $8$ 인 배열의 $x$ 번째 칸을 읽는 프로그램을 보자. 이런 접근이 배열 안에 있는지를 모든 프로그램에 대해 정확히 판정하는 알고리즘은 없다. 추상해석은 $x$ 가 가질 수 있는 값의 집합을 구간처럼 더 거친 값으로 바꿔 계산하고, 그 구간이 $[0,7]$ 안에 있으면 접근이 안전하다고 판정한다.

# 직관

비자명한 의미론적 성질은 [Rice 정리](rice-theorem.md)에 따라 결정 불가능하므로, 분석기는 답을 한쪽으로만 틀리게 만든다. "이 배열 접근은 안전하다" 는 판정은 반드시 맞고, 위험하다는 판정은 틀릴 수 있다.

정확한 분석은 불가능하므로 무엇을 잃을지 먼저 정한다. 변수 $x$ 의 값 집합 $\lbrace 2,5,7\rbrace$ 대신 구간 $[2,7]$ 만 기억한다고 하자. 정수 집합의 [격자](order-lattices.md) 대신 구간의 격자에서 계산하는 것이다. 집합을 그것을 담는 가장 작은 구간으로 보내는 사상을 $\alpha$, 구간을 그 안의 정수 집합으로 되돌리는 사상을 $\gamma$ 라 하면 $\alpha(\lbrace 2,5,7\rbrace)=[2,7]$ 이고 $\gamma([2,7])=\lbrace 2,3,4,5,6,7\rbrace$ 이다. 되돌린 집합은 원래보다 커지며, 커지는 방향이 항상 같다. 과대근사(over-approximation)만 하고 과소근사(under-approximation)는 하지 않는다.

건전성(soundness)이 이 비대칭에서 나온다. 분석기가 $x\in[2,7]$ 을 내놓으면 실제 값이 그 안에 있으므로 $x\ne0$ 이라는 결론을 믿을 수 있고, $x\in[-1,7]$ 이 나오면 $0$ 인지 아닌지 가려지지 않는다. 거짓 경보(false alarm)는 나오지만 놓친 오류는 없다. Cousot 부부가 1977 년에 이 구도를 [Galois 연결](galois-connections.md)로 형식화했다.[^1]

# 정의

## 추상 영역과 Galois 연결

구체 영역 $(C,\sqsubseteq)$ 와 추상 영역 $(A,\sqsubseteq^\sharp)$ 가 모두 완비 격자이고, 추상화 $\alpha\colon C\to A$ 와 구체화 $\gamma\colon A\to C$ 가 Galois 연결을 이룬다고 하자. $\alpha\circ\gamma=\mathrm{id}\_A$ 이면 **Galois 삽입(Galois insertion)** 이라 한다. 이때 서로 다른 두 추상값이 같은 구체 집합을 나타내는 일이 없다.

직관 절에서 $C$ 는 정수 집합의 멱집합이다. $A$ 는 끝점이 정수나 $-\infty$, $+\infty$ 인 구간과 $\bot$ 의 격자다. $\bot$ 는 빈 집합을 나타내는 맨 아래 원소(bottom)이고, 두 구간의 상한(join) $\sqcup$ 는 둘을 담는 가장 작은 구간, 하한(meet) $\sqcap$ 는 둘의 교집합이다. 끝점에 $\pm\infty$ 를 넣어야 짝수 전체 같은 무한집합에도 $\alpha$ 의 값이 있다. 모든 구간 $\lbrack l,u\rbrack$ 에 대해 $\gamma(\lbrack l,u\rbrack)$ 를 담는 가장 작은 구간이 $\lbrack l,u\rbrack$ 자신이므로 $\alpha\circ\gamma=\mathrm{id}\_A$ 이고, 이 연결은 Galois 삽입이다.

## 건전한 추상 전이함수

구체 전이함수 $F\colon C\to C$ 에 대해 $F^\sharp\colon A\to A$ 가 **건전(sound)** 하다는 것은 모든 $a\in A$ 에서 다음이 성립한다는 뜻이다.

$$
\alpha(F(\gamma(a)))\thickspace\sqsubseteq^\sharp\thickspace F^\sharp(a)
$$

이는 각 추상값에서 한 걸음 나아간 결과를 $F^\sharp$ 가 과대근사한다는 뜻이다. 등호가 성립하는 $F^\sharp=\alpha\circ F\circ\gamma$ 를 **최적 추상 전이함수(best abstract transformer)** 라 한다. 구체 전이함수 $F(S)=\lbrace x+1:x\in S\rbrace$ 에 대해 $F^\sharp(\lbrack l,u\rbrack)=\lbrack l+1,u+1\rbrack$ 은 최적 추상 전이함수다. $\lbrack 2,7\rbrack$ 에서 $F$ 를 거친 집합 $\lbrace 3,\dots,8\rbrace$ 을 담는 가장 작은 구간이 $\lbrack 3,8\rbrack$ 이다.

## 위드닝과 내로잉

연산자 $\nabla\colon A\times A\to A$ 가 **위드닝(widening)** 이라 함은 다음을 만족하는 것이다.

1. $a\sqsubseteq a\nabla b$ 이고 $b\sqsubseteq a\nabla b$
2. 임의의 증가 사슬 $b_0\sqsubseteq^\sharp b_1\sqsubseteq^\sharp\cdots$ 에 대해 $a_0=b_0$ , $a_{n+1}=a_n\nabla b_{n+1}$ 로 정의한 수열이 유한 단계에 안정화

루프의 불변량은 전이함수의 최소 고정점이다. 추상 전이함수 $F^\sharp$ 를 $\bot$ 에서 되풀이 적용한 열 $\bot,F^\sharp(\bot),F^\sharp(F^\sharp(\bot)),\dots$ 을 Kleene 반복(Kleene iteration)이라 한다. 추상 영역에 끝없이 올라가는 사슬이 있으면, 곧 무한 높이(infinite height)이면 이 반복이 끝나지 않거나 지나치게 느리다. 구간 영역이 그런 경우다. 아래 코드의 `F` 는 구간 영역의 추상 전이함수 $F^\sharp$ 다.

같은 꼴로 $\Delta\colon A\times A\to A$ 가 **내로잉(narrowing)** 이라 함은 $b\sqsubseteq^\sharp a$ 일 때 $b\sqsubseteq^\sharp a\Delta b\sqsubseteq^\sharp a$ 이고, 하강 사슬에 대해 같은 방식으로 정의한 수열이 유한 단계에 안정화하는 것이다.

```javascript
const BOT = 'bot';
const mk = (l, u) => (l > u ? BOT : [l, u]);
const join = (a, b) => a === BOT ? b : b === BOT ? a : mk(Math.min(a[0],b[0]), Math.max(a[1],b[1]));
const meet = (a, b) => a === BOT || b === BOT ? BOT : mk(Math.max(a[0],b[0]), Math.min(a[1],b[1]));
const add1 = (a) => a === BOT ? BOT : mk(a[0] + 1, a[1] + 1);
const eq = (a, b) => a === BOT || b === BOT ? a === b : a[0] === b[0] && a[1] === b[1];

// 위드닝: 늘어나는 쪽 끝을 곧바로 무한으로 보낸다
const widen = (a, b) => a === BOT ? b : b === BOT ? a :
  mk(b[0] < a[0] ? -Infinity : a[0], b[1] > a[1] ? Infinity : a[1]);

// 분석 대상: x = 0; while (x < 100) x = x + 1;
// 루프 머리의 불변량은 X = [0,0] ⊔ ((X ⊓ [-∞,99]) + 1) 의 최소 고정점
const F = (X) => join(mk(0, 0), add1(meet(X, mk(-Infinity, 99))));

// 같은 단계함수를 안정할 때까지 돌린다
const iterate = (step, start) => {
  let X = start;
  for (;;) { const Y = step(X); if (eq(X, Y)) return X; X = Y; }
};

const kleene   = iterate(F, BOT);
const widened  = iterate((X) => widen(X, F(X)), BOT);
const narrowed = iterate(F, widened);
```

순진한 반복은 $[0,0],[0,1],[0,2],\dots$ 로 한 칸씩 올라가 $102$ 단계가 걸리고, 상한이 $10^9$ 였다면 사실상 끝나지 않는다. 위드닝은 상한이 늘어나는 것을 보고 곧바로 $+\infty$ 로 점프해 $3$ 단계에 멈춘다. 그 결과 $[0,+\infty]$ 는 너무 거칠다. 여기서 $F$ 를 다시 적용하는 하강 반복(descending iteration)이 $[0,100]$ 을 되찾는다. 이 예에서는 두 번 만에 멈추지만, 일반적으로 하강 반복이 끝나도록 강제하는 것은 위의 내로잉 연산자다. 위드닝은 임의로 크게 뛰어 답이 부정확해질 수 있지만 위로만 뛰므로 건전성은 깨지지 않고, 조건 2 가 종료를 강제한다.

# 성질

## 고정점 전달 정리

함수 $G$ 의 최소 고정점(least fixpoint)을 $\mathrm{lfp}\thinspace G$ 로 쓴다. $F$ 와 $F^\sharp$ 가 단조이고 $F^\sharp$ 가 건전하면 다음이 성립한다. 이 정리를 고정점 전달 정리(fixpoint transfer theorem)라 한다.

$$
\mathrm{lfp}\thinspace F\thickspace\sqsubseteq\thickspace\gamma\bigl(\mathrm{lfp}\thinspace F^\sharp\bigr)
$$

*증명.* $a=\mathrm{lfp}\thinspace F^\sharp$ 라 하자. Galois 연결에서 $\alpha(c)\sqsubseteq^\sharp b$ 와 $c\sqsubseteq\gamma(b)$ 가 동치이므로, 건전성 $\alpha(F(\gamma(a)))\sqsubseteq^\sharp F^\sharp(a)=a$ 는 $F(\gamma(a))\sqsubseteq\gamma(a)$ 와 같다. 완비 격자 위의 단조함수의 최소 고정점은 $F(c)\sqsubseteq c$ 인 모든 $c$ 의 하한이라는 Knaster–Tarski 정리에 따라 $\mathrm{lfp}\thinspace F\sqsubseteq\gamma(a)$ 다. 분석기의 건전성은 이 정리로 증명한다.

## 추상화 사상의 존재

Galois 연결의 판정 조건이 설계에 쓰인다. $C$, $A$ 가 완비 격자이고 $\gamma$ 가 임의의 하한을 보존하면, 다음으로 정의한 $\alpha$ 가 $\gamma$ 와 Galois 연결을 이루는 유일한 사상이다.

$$
\alpha(c)=\mathop{\sqcap^\sharp}\lbrace a\in A: c\sqsubseteq\gamma(a)\rbrace
$$

그래서 $\gamma$ 를 먼저 정하고 하한 보존만 확인하면 된다.

## 최적 추상 전이함수의 계산 가능성

최적 추상 전이함수는 항상 존재하지만 계산 가능하지 않을 수 있어, 실무에서는 더 거친 건전한 전이함수를 쓴다.

## 정밀도와 비용의 교환

| 추상 영역 | 기억하는 것 | 비용 |
|---|---|---|
| 부호 $\lbrace-,0,+\rbrace$ | 부호만 | 아주 쌈 |
| 구간 $[l,u]$ | 변수별 범위 | 쌈 |
| 팔각형(octagon) $\pm x\pm y\le c$ | 변수 쌍의 관계 | 중간 |
| 다면체 $\sum a_ix_i\le b$ | 선형 관계 전부 | 비쌈 |

구간 영역은 변수 사이의 관계를 잊는다. $x\in[0,5]$, $y\in[0,5]$ 이고 $x=y$ 여도 분석기는 $x-y=0$ 을 표현할 수 없어 $x-y\in[-5,5]$ 를 내놓는다.

추상 영역이 정밀할수록 거짓 경보가 줄지만 각 연산이 비싸진다. 다면체 영역은 볼록 껍질 계산이 지수적일 수 있어 큰 프로그램에 쓰기 어렵다. 팔각형 영역은 변수 개수를 $n$ 이라 할 때 $O(n^3)$ 시간의 [최단경로](shortest-paths.md) 닫힘으로 균형을 잡는다[^3]. 실무 분석기는 여러 영역을 직접 곱(direct product)이나 축소된 곱(reduced product)으로 합쳐 쓰거나 프로그램 구간마다 다른 영역을 붙인다.

## 완전성

추상 전이함수 $F^\sharp$ 가 **완전(complete)** 하다는 것은 $\alpha\circ F=F^\sharp\circ\alpha$ 가 성립해 추상화가 한 걸음 계산에서 정보를 더 잃지 않는다는 뜻이다[^4]. 건전성은 설계로 얻지만 완전성은 드물다. 특정 성질에 대해 특정 영역이 완전한 경우가 있고, 영역을 고쳐 완전하게 만드는 방법이 따로 연구된다[^4].

## 위드닝 지점과 정밀도

위드닝 지점을 어디에 두느냐가 결과를 크게 바꾼다. 루프 머리마다 위드닝을 걸면 안전하지만 거칠고, 몇 번 반복한 뒤에 위드닝을 거는 지연 위드닝(delayed widening)은 정밀해지지만 느리다. 위 예제에서 $F$ 를 두 번 돌려 $[0,1]$ 에서 위드닝을 시작해도 상한이 곧바로 $+\infty$ 로 간다. 이 예에서 $[0,+\infty]$ 를 피하려면 위드닝이 상한을 미리 정한 임계값 가운데 새 상한 이상인 가장 작은 값으로 보내게 하면 된다. 이것을 임계값 위드닝(widening with thresholds)이라 한다. 임계값 $100$ 을 두면 반복이 $\bot$, $[0,0]$, $[0,100]$ 을 거쳐 $[0,100]$ 에서 멈춘다.

## Rice 정리와의 관계

Rice 정리는 정확한 분석이 없다는 것만 말하고, 한쪽으로만 틀리는 분석은 막지 않는다. 추상해석은 이런 분석을 설계하는 방법이다.

# 활용

- **산업용 분석기.** Astrée 는 Airbus A340 비행 제어 소프트웨어의 C 코드 132,000 줄에서 실행시간 오류가 없음을 거짓 경보 없이 증명했다[^2]. 이를 위해 디지털 필터용 타원체 영역(ellipsoid domain) 같은, 대상 프로그램군에 특화된 추상 영역을 설계했다.
- **컴파일러 최적화.** 상수 전파(constant propagation), 범위 검사 제거(bounds-check elimination), 별칭 분석(alias analysis)이 추상해석의 사례다. 최적화가 프로그램의 의미를 바꾸지 않으려면 분석이 건전해야 한다.
- **기계학습 모형 검증.** 신경망의 입력 영역을 구간, zonotope, 다면체 영역으로 전파해 출력 범위를 과대근사하면 견고성(robustness)을 증명할 수 있다[^5].

[^1]: P. Cousot, R. Cousot, *Abstract interpretation: a unified lattice model for static analysis of programs by construction or approximation of fixpoints*, POPL (1977), 238–252, DOI 10.1145/512950.512973. 위드닝과 내로잉도 이 논문에서 쓰였다. 두 접근의 비교는 같은 저자의 *Comparing the Galois connection and widening/narrowing approaches to abstract interpretation*, PLILP (1992), LNCS 631, 269–295, DOI 10.1007/3-540-55844-6_142.
[^2]: https://www.astree.ens.fr/ . 설계는 B. Blanchet 등, *A static analyzer for large safety-critical software*, PLDI (2003), DOI 10.1145/781131.781153, arXiv:cs/0701193.
[^3]: A. Miné, *The octagon abstract domain*, Higher-Order and Symbolic Computation 19 (2006), DOI 10.1007/s10990-006-8609-1, arXiv:cs/0703084.
[^4]: R. Giacobazzi, F. Ranzato, F. Scozzari, *Making abstract interpretations complete*, J. ACM 47(2) (2000), 361–416, DOI 10.1145/333979.333989.
[^5]: T. Gehr 등, *AI2: Safety and robustness certification of neural networks with abstract interpretation*, IEEE S&P (2018), https://ddana.net.technion.ac.il/files/2019/10/sp18.pdf

# 연관 문서

## 선수지식

- [Galois 연결](galois-connections.md)
- [Rice 정리](rice-theorem.md)

## 더 알아보기

아직 연결한 문서가 없다.

#order_theory #computation #logic
