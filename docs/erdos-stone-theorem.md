# Erdős–Stone 정리

# 개요

**Erdős–Stone 정리(Erdős–Stone theorem)** 는 고정 그래프 $H$ 를 부분그래프로 담지 않는 $n$ 정점 그래프의 최대 간선 수가 $H$ 의 색칠수 하나로 정해진다는 정리다. 정점 $n$ 개에 간선을 되도록 많이 넣되 길이 $5$ 의 순환이 생기지 않게 하려면 몇 개까지 넣을 수 있는지 묻는 문제가 이 꼴이다. 이 정리는 정점을 고르게 몇 묶음으로 나눠 묶음 사이만 이은 그래프가 거의 최적임을 보여, 최대 간선 수의 주항을 준다.

# 직관

[Turán 정리](turan-theorem.md)는 $K_{r+1}$ 을 담지 않는 $n$ 정점 그래프의 간선이 최대 $(1-1/r)n^2/2$ 개임을 준다. $H$ 를 완전그래프가 아닌 그래프로 바꾸어 길이 $5$ 의 순환 $C_5$ 를 금지한다. $C_5$ 는 완전그래프가 아니므로 Turán 정리를 그대로 쓸 수 없다.

아래에서 구성을 세운다. 두 쪽이 각각 $n/2$ 개 정점인 완전이분그래프는 홀수 길이 순환을 담지 않으므로 $C_5$ 가 없고 간선이 $n^2/4$ 개다. 이 그래프는 Turán 그래프 $T_2(n)$ 이고 간선 수가 $r=2$ 인 Turán 값과 같다. $C_5$ 를 두 색으로 칠할 수 없다는 것이 $C_5$ 가 들어가지 못하는 이유다.

$H$ 가 무엇이든 같은 구성이 된다. $\chi(H)=r+1$ 이면 $H$ 를 $r$ 색으로 칠할 수 없고, Turán 그래프 $T_r(n)$ 의 부분그래프는 모두 $r$ 색으로 칠할 수 있으므로 $T_r(n)$ 에 $H$ 가 없다. 하한 $(1-1/r)n^2/2$ 가 모든 $H$ 에 대해 나온다.

위에서 상한을 세운다. 간선이 그 값보다 $\varepsilon n^2$ 만큼 많으면 $H$ 가 생겨야 한다. [Szemerédi 정규성 보조정리](szemeredi-regularity-lemma.md)로 정규 분할을 잡고 밀도가 높은 정규 쌍만 간선으로 남긴 축소 그래프(reduced graph)를 만들면, 간선이 그만큼 많다는 조건이 축소 그래프에 $K_{r+1}$ 을 강제한다.

그 $r+1$ 개 조각은 서로 정규이고 밀도가 높으므로 셈 보조정리(counting lemma)가 그 안에서 $H$ 의 복사본을 준다. $H$ 의 모양 가운데 답에 남는 것은 색칠수뿐이다.

# 정의

## 극단 함수

$H$ 를 부분그래프로 담지 않는 $n$ 정점 그래프의 간선 수의 최댓값을 **극단 함수(extremal function)** $\mathrm{ex}(n,H)$ 라 한다. 정점 $4$ 개에서 삼각형이 없는 그래프는 두 쪽이 $2$ 개씩인 완전이분그래프가 간선 $4$ 개로 가장 많으므로 $\mathrm{ex}(4,K_3)=4$ 다.

## Turán 밀도

다음 극한을 $H$ 의 **Turán 밀도(Turán density)** 라 한다.

$$
\pi(H)=\lim_{n\to\infty}\frac{\mathrm{ex}(n,H)}{\binom n2}
$$

Turán 정리에서 $\mathrm{ex}(n,K_3)=\lfloor n^2/4\rfloor$ 이므로 $\pi(K_3)=1/2$ 이다.

# 성질

## 극한의 존재

$\mathrm{ex}(n,H)/\binom n2$ 는 $n$ 에 대해 증가하지 않는다. $n$ 정점 극단 그래프 $G$ 에서 정점 하나를 뺀 그래프 $n$ 개는 각각 $H$ 를 담지 않으므로 간선이 $\mathrm{ex}(n-1,H)$ 개 이하다. $G$ 의 간선 하나는 양 끝점이 아닌 정점을 뺀 $n-2$ 개의 그래프에 남으므로 다음이 성립한다.

$$
(n-2)\thinspace\mathrm{ex}(n,H)\le n\thinspace\mathrm{ex}(n-1,H)
$$

양변을 $(n-2)\binom n2$ 로 나누면 $\binom n2$ 와 $\binom{n-1}2$ 의 비가 $n/(n-2)$ 이므로 비율이 증가하지 않는다. 비율이 $0$ 이상이므로 극한 $\pi(H)$ 가 존재한다.

## Erdős–Stone 정리

$\chi(H)=r+1\ge 2$ 이면 다음이 성립한다.

$$
\mathrm{ex}(n,H)=\Bigl(1-\frac1r\Bigr)\frac{n^2}2+o(n^2)
$$

따라서 $\pi(H)=1-1/r$ 이다. $C_5$ 는 $\chi(C_5)=3$ 이므로 $\mathrm{ex}(n,C_5)=n^2/4+o(n^2)$ 이다.

## 완전 다분 그래프 꼴의 진술

모든 $r,t$ 와 $\varepsilon\gt 0$ 에 대해 $n$ 이 충분히 크면, 간선이 $(1-1/r+\varepsilon)n^2/2$ 개 이상인 $n$ 정점 그래프는 각 부분의 크기가 $t$ 인 완전 $(r+1)$ 분 그래프 $K_{r+1}(t)$ 를 부분그래프로 담는다.

이 꼴이 원래 진술이고, $H$ 의 정점이 $h$ 개이면 $\chi(H)=r+1$ 에서 $H\subseteq K_{r+1}(h)$ 이므로 위의 정리가 따라온다. $K_{r+1}(t)$ 자체는 $r$ 색으로 칠할 수 없으므로 하한도 같은 값이다.

## 색칠수 2 인 경우

$\chi(H)=2$ 이면 정리는 $\mathrm{ex}(n,H)=o(n^2)$ 만 말하고 주항을 주지 않는다. 이분그래프를 금지하는 문제는 그래서 따로 다루며, $K_{s,t}$ 의 경우 [Zarankiewicz 문제](zarankiewicz-problem.md)의 Kővári–Sós–Turán 정리(Kővári–Sós–Turán theorem)가 상한 $O(n^{2-1/s})$ 를 준다. 길이 $4$ 의 순환을 금지하면 $\mathrm{ex}(n,C_4)$ 가 $n^{3/2}/2$ 규모다.

## 수렴 속도

정규성 보조정리를 쓰는 증명은 $o(n^2)$ 항의 크기를 $\varepsilon$ 에 대한 탑 함수(tower function)를 거쳐 재므로 $n$ 이 매우 커야 뜻이 있다. 1946 년 Erdős 와 Stone 의 원래 증명은 정규성 보조정리를 쓰지 않는다. B. Bollobás 와 P. Erdős 는 $K_{r+1}(t)$ 의 $t$ 를 $\log n$ 규모로 키울 수 있음을 보였다[^1].

# 활용

- 금지 부분그래프 문제. 한 그래프를 금지한 극단 문제의 주항이 색칠수로 정해지므로, 남는 문제는 색칠수가 $2$ 인 경우와 오차항의 크기다. 색칠수가 $3$ 이상인 $H$ 에 대해서는 Turán 그래프가 주항까지 최적이다.
- [초그래프 Turán 문제](hypergraph-turan-problem.md). 초그래프에서는 색칠수 같은 하나의 양으로 답이 정해지지 않는다. 네 정점 위의 완전 $3$ 균일 초그래프의 Turán 밀도가 $5/9$ 라는 Turán 추측(Turán's conjecture)은 열린 문제다[^2].
- 정규성 보조정리의 응용. 축소 그래프를 만들어 밀도 조건을 부분그래프의 존재로 바꾸는 논법의 기본형이 이 증명이다.

[^1]: B. Bollobás, P. Erdős, "On the structure of edge graphs", Bull. London Math. Soc. 5 (1973), 317–321.

[^2]: P. Keevash, "Hypergraph Turán problems", Surveys in Combinatorics 2011, London Math. Soc. Lecture Note Ser. 392 (2011), 83–140. Turán 추측이 열려 있다고 적는다.

# 연관 문서

## 선수지식

- [Turán 정리](turan-theorem.md)
- [Szemerédi 정규성 보조정리](szemeredi-regularity-lemma.md)

## 더 알아보기

- [초그래프 Turán 문제](hypergraph-turan-problem.md)

#combinatorics #graph_theory
