# Baire 함수

# 개요

**Baire 함수(Baire function)** 는 연속함수에서 시작해 점별 극한을 되풀이해 얻는 함수다. 미분 가능한 함수의 도함수는 연속이 아닐 수 있지만, 할선 기울기라는 연속함수들의 점별 극한이다. 그러면 도함수가 모든 점에서 불연속일 수 있는가, 유리수에서 $1$ 이고 무리수에서 $0$ 인 함수가 어떤 함수의 도함수일 수 있는가를 묻게 된다.

Baire 함수는 점별 극한을 몇 번 거쳤는지로 함수를 등급으로 나누고, 등급마다 연속인 점이 얼마나 많은지를 정한다.

# 직관

$F$ 가 모든 점에서 미분 가능하면 다음이 성립한다.

$$
F^\prime(x)=\lim_{n\to\infty}n\Bigl(F\bigl(x+\tfrac1n\bigr)-F(x)\Bigr)
$$

오른쪽의 함수 $x\mapsto n(F(x+1/n)-F(x))$ 는 $n$ 마다 연속이다. 그래서 $F^\prime$ 은 연속함수열의 점별 극한이다.

유리수에서 $1$, 무리수에서 $0$ 인 함수 $D$ 도 점별 극한으로 쓸 수 있지만 극한을 두 번 거친다. $n\to\infty$ 이면 $(\cos(m!\pi x))^{2n}$ 은 $m!x$ 가 정수일 때 $1$, 아니면 $0$ 으로 간다. 이어서 $m\to\infty$ 로 보내면, 유리수 $x=p/q$ 는 $m\ge q$ 부터 $m!x$ 가 정수라 $1$ 이 되고 무리수는 늘 $0$ 이다.

도함수는 연속함수열의 극한 한 번으로, $D$ 는 극한 두 번으로 적혔다. 극한을 몇 번 거쳐야 하는지를 함수의 등급으로 삼는다.

# 정의

$X$ 를 거리공간으로 둔다. $X$ 위의 연속인 실숫값 함수를 **Baire 0 급 함수** 라 한다. 서수 $\alpha\gt 0$ 에 대해, $\alpha$ 보다 작은 급의 함수들로 된 열의 점별 극한을 **Baire $\alpha$ 급 함수(Baire class α function)** 라 한다[^1].

$\alpha$ 가 셀 수 있는 서수 전체를 지나는 동안 모든 급의 합집합을 Baire 함수라 한다. 셀 수 있는 서수들의 열은 셀 수 있는 서수 안에서 상한을 가지므로, 첫 셀 수 없는 서수 $\omega\_1$ 에서 더 늘지 않는다.

예. 직관 절의 도함수 $F^\prime$ 은 Baire 1 급이다. 함수 $D$ 는 Baire 2 급이고, 아래 정리로 Baire 1 급이 아니다. 계단함수와 반연속함수도 Baire 1 급이다.

# 성질

## Baire 정리

$X$ 가 완비 거리공간이고 $f$ 가 Baire 1 급이면 $f$ 가 연속인 점의 집합은 조밀한 $G_\delta$ 집합이다[^1]. 이것이 Baire 의 정리이고, [Baire 범주 정리](baire-category.md)로 증명한다.

증명의 요지. $f=\lim f_n$ 이고 $\varepsilon\gt 0$ 이면, $m,n\ge N$ 일 때 $\vert f_m(x)-f_n(x)\vert\le\varepsilon$ 인 점 $x$ 의 집합 $E_N$ 은 닫힌집합이고 $X=\bigcup_N E_N$ 이다. 범주 정리에 따르면 임의의 열린집합 $V$ 안에서 어떤 $E_N\cap V$ 가 내부를 가진다. 그 내부에서 $\vert f-f_N\vert\le\varepsilon$ 이고 $f_N$ 이 연속이므로 $f$ 의 진동이 $3\varepsilon$ 이하다. 진동이 $\varepsilon$ 이상인 점의 집합이 닫히고 내부가 없으므로, 연속점의 집합은 이런 집합들의 여집합의 교집합이다.

## Baire 의 판정

$X$ 가 [Polish 공간](polish-spaces.md)이면 $f$ 가 Baire 1 급인 것은 공집합이 아닌 모든 닫힌집합 $P$ 에 대해 $f$ 를 $P$ 로 제한한 함수가 연속인 점을 갖는 것과 동치다[^1]. Baire 정리는 이 조건의 한쪽 방향이고, 다른 방향은 연속함수열을 직접 만든다.

## Lebesgue–Hausdorff 정리

$X$ 가 거리공간이면 $f$ 가 Baire 1 급인 것은 모든 열린집합 $U$ 의 역상 $f^{-1}(U)$ 가 닫힌집합을 셀 수 있는 개수만큼 모은 합집합인 것과 동치다. 일반적으로 Baire $\alpha$ 급 함수는 [Borel 계층](borel-hierarchy.md)의 $\alpha+1$ 단계 집합으로 역상이 잡히는 함수와 같고, 따라서 Baire 함수 전체는 Borel 가측함수 전체와 같다[^1]. 이것이 Lebesgue–Hausdorff 정리(Lebesgue–Hausdorff theorem)다.

$X$ 가 셀 수 없는 Polish 공간이면 셀 수 있는 모든 서수 $\alpha$ 에서 Baire $\alpha$ 급이지만 더 작은 급이 아닌 함수가 있다[^1].

# 활용

- 도함수의 연속점. 모든 점에서 미분 가능한 함수의 도함수는 Baire 1 급이므로 조밀한 $G_\delta$ 집합에서 연속이다. 직관 절의 $D$ 는 이 조건을 어겨 도함수가 아니다.
- 가측함수의 기술. 확률론과 측도론에서 쓰는 Borel 가측함수는 Lebesgue–Hausdorff 정리로 연속함수에서 점별 극한을 셀 수 있는 서수 번 거쳐 얻는 함수로 기술된다.
- [Banach 공간](banach-spaces.md). 점별 수렴 위상으로 본 Baire 1 급 함수의 콤팩트 집합은 Rosenthal 의 $\ell^1$ 정리(Rosenthal's ℓ¹ theorem)와 Bourgain–Fremlin–Talagrand 정리(Bourgain–Fremlin–Talagrand theorem)에서 다루어진다[^2].

[^1]: A. S. Kechris, *Classical Descriptive Set Theory*, Graduate Texts in Mathematics 156, Springer, 1995.
[^2]: J. Bourgain, D. H. Fremlin, M. Talagrand, "Pointwise compact sets of Baire-measurable functions", American Journal of Mathematics 100 (1978), 845–886.

# 연관 문서

## 선수지식

- [Baire 범주 정리](baire-category.md)

## 더 알아보기

아직 연결한 문서가 없다.

#analysis #topology #set_theory
