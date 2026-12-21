# 기수의 Kőnig 정리

# 개요

**기수의 Kőnig 정리(Kőnig's theorem)** 는 첨자 $i$ 마다 집합 $A_i$ 의 [기수](cardinality.md)가 $B_i$ 의 기수보다 작으면, $A_i$ 들의 합의 기수가 $B_i$ 들의 곱의 기수보다 작다는 정리다. 연속체의 크기 $2^{\aleph_0}$ 는 공리계만으로 정해지지 않아서, $\aleph_1$ 일 수도 $\aleph_2$ 일 수도 있다. 그렇다면 $\aleph_\omega$ 일 수도 있는지 물을 수 있다. $\aleph_\omega$ 는 더 작은 기수 $\aleph_0,\aleph_1,\aleph_2,\dots$ 가산 개를 합해서 닿는 기수이고, Kőnig 정리는 이렇게 짧게 합해서 닿는 기수와 $2^{\aleph_0}$ 의 크기를 견주어 $2^{\aleph_0}\ne\aleph_\omega$ 임을 보인다.

# 직관

유한집합으로 먼저 본다. $A_1,A_2,A_3$ 의 크기가 $0,1,2$ 이고 $B_1,B_2,B_3$ 의 크기가 $1,2,3$ 이면, $A_i$ 들을 서로 겹치지 않게 모은 합집합의 크기는 $0+1+2=3$ 이고 $B_i$ 에서 하나씩 골라 만든 순서쌍의 개수는 $1\cdot 2\cdot 3=6$ 이다. 합이 곱보다 작다.

무한집합에서는 더하기와 곱하기가 크기를 잘 늘리지 않으므로 같은 결론이 당연하지 않다. 그래도 같은 꼴의 논증이 통한다. 합집합의 원소 하나를 곱의 원소 하나, 곧 좌표마다 $B_i$ 의 원소를 하나씩 적은 목록에 대응시키는 사상 $f$ 가 있다고 한다. 좌표 $i$ 를 보면 $A_i$ 의 원소들이 그 좌표에 적는 값은 $\vert A_i\vert$ 개 이하이고, 이것은 $\vert B_i\vert$ 보다 적다. 그래서 좌표 $i$ 에 아무도 적지 않은 값 $b_i$ 가 남는다. 좌표마다 이렇게 고른 목록 $(b_i)$ 는 $A_i$ 의 어느 원소의 상과도 좌표 $i$ 에서 다르므로 $f$ 의 상에 없다. Cantor 의 대각선 논법을 좌표마다 따로 하는 셈이다.

모든 $A_i$ 를 한 점, 모든 $B_i$ 를 두 점 집합 $\lbrace 0,1\rbrace$ 로 두고 첨자 집합을 크기 $\kappa$ 로 잡으면 합의 크기는 $\kappa$, 곱의 크기는 $2^\kappa$ 이다. 정리는 Cantor 정리 $\kappa\lt 2^\kappa$ 가 된다.

# 정의

## 기수의 합과 곱

첨자 집합 $I$ 와 집합족 $(A_i)\_{i\in I}$ 에 대해 **기수의 합(cardinal sum)** 은 서로 겹치지 않게 만든 합집합의 기수다.

$$
\sum_{i\in I}\vert A_i\vert=\Bigl\vert\bigcup_{i\in I}\lbrace i\rbrace\times A_i\Bigr\vert
$$

**기수의 곱(cardinal product)** 은 각 $i$ 에 $B_i$ 의 원소 하나를 대응시키는 함수 전체의 집합 $\prod_{i\in I}B_i$ 의 기수다. 직관 절의 유한한 예에서 합은 $3$, 곱은 $6$ 이다. $I$ 가 크기 $\lambda$ 이고 모든 $B_i$ 가 크기 $\kappa$ 이면 곱은 $\kappa^\lambda$ 다.

## 공종도

무한 기수 $\kappa$ 를 기수가 $\kappa$ 보다 작은 집합들의 합집합으로 쓸 때 필요한 집합의 최소 개수를 $\kappa$ 의 **공종도(cofinality)** $\mathrm{cf}(\kappa)$ 라 한다. $\mathrm{cf}(\kappa)=\kappa$ 이면 **정칙 기수(regular cardinal)**, $\mathrm{cf}(\kappa)\lt\kappa$ 이면 **특이 기수(singular cardinal)** 라 한다.

- $\aleph_0$ 은 유한집합 유한 개의 합집합으로 쓸 수 없으므로 정칙이다.
- $\aleph_\omega$ 는 $\aleph_0,\aleph_1,\aleph_2,\dots$ 를 기수로 갖는 집합 가산 개의 합집합이므로 $\mathrm{cf}(\aleph_\omega)=\aleph_0$ 이고 특이하다.

## Kőnig 정리

모든 $i\in I$ 에서 $\vert A_i\vert\lt\vert B_i\vert$ 이면 다음이 성립한다.[^1]

$$
\sum_{i\in I}\vert A_i\vert\lt\prod_{i\in I}\vert B_i\vert
$$

# 성질

## 증명

작거나 같다는 쪽부터 보인다. $\vert A_i\vert\lt\vert B_i\vert$ 이므로 단사 $g_i:A_i\to B_i$ 가 있고, 그 상에 들지 않는 점 $c_i\in B_i$ 가 있다. $B_i$ 가 유한하면 원소 수가 많아서, 무한하면 $g_i$ 가 전단사일 수 없어서 그렇다. $a\in A_i$ 를 좌표 $i$ 에 $g_i(a)$, 다른 좌표 $j$ 에 $c_j$ 를 적은 목록으로 보낸다. 목록에서 값이 $g_j(A_j)$ 에 드는 좌표는 $i$ 하나뿐이므로 $i$ 와 $a$ 를 되찾을 수 있고, 이 사상은 단사다.

같지 않다는 쪽은 직관 절의 논증이다. 사상 $f:\bigcup_i\lbrace i\rbrace\times A_i\to\prod_iB_i$ 가 주어지면, 각 $i$ 에서 집합 $\lbrace f(i,a)\_i:a\in A_i\rbrace$ 의 기수는 $\vert A_i\vert$ 이하이므로 $B_i$ 전체가 아니다. 그 밖의 원소 $b_i$ 를 고르면 $(b_i)\_{i\in I}$ 는 $f$ 의 상에 없다. 따라서 전사는 없다.

두 단계 모두 모든 $i$ 에서 동시에 $g_i$, $c_i$, $b_i$ 를 골라야 하므로 [선택공리](axiom-of-choice.md)를 쓴다. 이 꼴의 Kőnig 정리는 선택공리와 동치다.[^1]

## 특이 기수의 거듭제곱

모든 무한 기수 $\kappa$ 에서 $\kappa\lt\kappa^{\mathrm{cf}(\kappa)}$ 다.

$\mu=\mathrm{cf}(\kappa)$ 로 두면, 공종도의 정의로 $\kappa$ 는 기수가 $\kappa$ 보다 작은 집합 $X_\alpha$ 들 $\mu$ 개의 합집합이다. 합집합은 서로 겹치지 않는 합보다 크지 않으므로 다음이 나온다.

$$
\kappa\le\sum_{\alpha\lt\mu}\vert X_\alpha\vert\lt\prod_{\alpha\lt\mu}\kappa=\kappa^\mu
$$

가운데 부등호가 Kőnig 정리다. 예로 $\aleph_\omega\lt\aleph_\omega^{\aleph_0}$ 이다.

## 연속체의 공종도

모든 무한 기수 $\kappa$ 에서 $\kappa\lt\mathrm{cf}(2^\kappa)$ 다.

$\mathrm{cf}(2^\kappa)\le\kappa$ 라고 하면 $2^\kappa$ 는 기수가 $2^\kappa$ 보다 작은 집합 $\kappa$ 개 이하의 합집합이다. 모자라는 자리는 빈 집합으로 채워 정확히 $\kappa$ 개로 만들고 그 기수를 $\lambda_\alpha$ 라 하면 다음이 나온다.

$$
2^\kappa\le\sum_{\alpha\lt\kappa}\lambda_\alpha\lt\prod_{\alpha\lt\kappa}2^\kappa=(2^\kappa)^\kappa=2^{\kappa\cdot\kappa}=2^\kappa
$$

$2^\kappa\lt 2^\kappa$ 는 모순이다. $\kappa=\aleph_0$ 이면 $\mathrm{cf}(2^{\aleph_0})\gt\aleph_0$ 이고, $\mathrm{cf}(\aleph_\omega)=\aleph_0$ 이므로 $2^{\aleph_0}\ne\aleph_\omega$ 다. 같은 이유로 $2^{\aleph_0}$ 은 $\aleph_{\omega+\omega}$, $\aleph_{\omega\cdot\omega}$ 처럼 공종도가 $\aleph_0$ 인 어느 기수도 될 수 없다.

# 활용

- [연속체 가설](continuum-hypothesis.md)의 독립성 뒤에 남는 제약. 정칙 기수 위의 멱집합 함수 $\kappa\mapsto 2^\kappa$ 에 대해서는 단조성과 $\kappa\lt\mathrm{cf}(2^\kappa)$ 가 공리계로부터 증명되는 유일한 제약이고, 나머지는 [강제법](forcing.md)으로 원하는 값을 만들 수 있다.[^1] 뒤의 제약이 이 문서의 따름정리다.
- Cantor 정리의 일반화. 직관 절에서 본 것처럼 $\kappa\lt 2^\kappa$ 는 모든 인수가 두 점인 경우이고, 인수의 크기와 개수를 따로 바꿔 가며 거듭제곱의 하한을 얻는다.
- 기수 산술. $\kappa^{\mathrm{cf}(\kappa)}\gt\kappa$ 는 특이 기수의 거듭제곱을 계산할 때 출발점이 되는 하한이다.

[^1]: Wikipedia, "Kőnig's theorem (set theory)", https://en.wikipedia.org/wiki/K%C5%91nig%27s_theorem_(set_theory). 정리는 Kőnig 가 1904 년 Heidelberg 국제수학자대회에서 더 약한 꼴로 발표했다.

# 연관 문서

## 선수지식

- [기수](cardinality.md)
- [선택공리](axiom-of-choice.md)

## 더 알아보기

아직 연결한 문서가 없다.

#set_theory #foundations
