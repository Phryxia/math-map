# 기수 불변량

# 개요

**기수 불변량(cardinal characteristic)** 은 실직선에 관한 물음의 답으로 나오는 [기수](cardinality.md) 가운데, 셀 수 있는 무한보다 크고 [실수](real-numbers.md) 전체의 개수 이하인 것이다. 실직선을 Lebesgue [측도](measure.md)가 $0$ 인 집합들로 덮는 데 필요한 집합의 최소 개수는 셀 수 있는 개수보다 크고 실수의 개수 이하인데, [연속체 가설](continuum-hypothesis.md)이 없으면 정확한 값이 정해지지 않는다. 이런 답에 각각 이름을 붙이고, 이름 붙인 기수들 사이의 부등식을 공리에서 증명하거나 [강제법](forcing.md)으로 부등식이 성립하지 않는 모형을 만든다.

# 직관

셀 수 없는 가장 작은 기수가 $\aleph_1$ 이고, 실수 전체의 개수, 곧 연속체(continuum)의 크기가 $2^{\aleph_0}$ 이다. 실직선을 Lebesgue 영집합(null set)들의 합집합으로 덮는다. 영집합을 셀 수 있게 많이 모아 합쳐도 영집합이므로 실직선이 되지 않고, 한 점씩 모으면 연속체만큼의 영집합으로 덮인다. 덮는 데 필요한 최소 개수는 $\aleph_1$ 이상이고 $2^{\aleph_0}$ 이하다. 연속체 가설 아래서는 두 값이 같아 답이 정해지지만, 가설 없이는 이 최소 개수가 얼마인지 따로 물어야 한다.

같은 물음을 영집합이 아닌 집합 가운데 가장 작은 것의 크기로 바꿔 던질 수도 있다. 덮는 개수와 이 크기는 같을 필요가 없고, 어느 쪽이 큰지도 [ZFC 공리계](zfc-axioms.md)(Zermelo–Fraenkel with choice)에서 정해지지 않는다. 제1범주 집합(meager set)은 조밀한 곳이 없는 집합의 가산 합집합이고 [Baire 범주 정리](baire-category.md)에서 정의한다. 제1범주 집합에 대해 같은 두 물음을 던지면 값이 둘 더 생긴다. 이렇게 얻은 기수들 사이의 대소 관계를 정하는 것이 문제다.

# 정의

기수 불변량은 아래 두 절의 기수처럼, 실직선의 σ 아이디얼이나 함수의 증가 순서에 대한 최소 크기로 정의되는 기수다.

## 아이디얼의 네 불변량

$\mathcal I$ 가 실직선의 부분집합이 이루는 σ 아이디얼(σ-ideal), 곧 부분집합과 셀 수 있는 합집합에 닫힌 모임이고, 모든 한 점 집합을 담으며 실직선 자신은 담지 않을 때 네 기수를 정한다. 이름은 additivity, covering number, uniformity, cofinality 에서 왔다.

| 기호 | 뜻 |
| --- | --- |
| $\mathrm{add}(\mathcal I)$ | 합집합이 $\mathcal I$ 에 속하지 않는 $\mathcal I$ 의 최소 부분족 크기 |
| $\mathrm{cov}(\mathcal I)$ | 합집합이 실직선인 $\mathcal I$ 의 최소 부분족 크기 |
| $\mathrm{non}(\mathcal I)$ | $\mathcal I$ 에 속하지 않는 집합의 최소 크기 |
| $\mathrm{cof}(\mathcal I)$ | $\mathcal I$ 의 각 원소마다 그것을 포함하는 원소가 들어 있는 최소 부분족 크기 |

영집합의 아이디얼을 $\mathcal N$, 제1범주 집합의 아이디얼을 $\mathcal M$ 으로 쓴다.

셀 수 있는 집합 전체의 아이디얼에서 네 값은 다음과 같다. 셀 수 있게 많은 셀 수 있는 집합의 합집합은 셀 수 있으므로 $\mathrm{add}\ge\aleph_1$ 이고, 서로 다른 한 점 집합 $\aleph_1$ 개의 합집합은 셀 수 없으므로 $\mathrm{add}=\aleph_1$ 이다. 크기 $\aleph_1$ 인 집합이 아이디얼 밖에 있으므로 $\mathrm{non}=\aleph_1$ 이다. $\kappa\lt 2^{\aleph_0}$ 개의 셀 수 있는 집합의 합집합은 크기가 $\kappa\cdot\aleph_0=\max(\kappa,\aleph_0)\lt 2^{\aleph_0}$ 이하이므로 $\mathrm{cov}=2^{\aleph_0}$ 이고, 공종족(cofinal family)은 덮는 족이고 셀 수 있는 집합 전체가 $2^{\aleph_0}$ 개이므로 $\mathrm{cof}=2^{\aleph_0}$ 이다.

## 유계 수와 지배 수

$\omega=\lbrace 0,1,2,\dots\rbrace$ 이고 $\omega^{\omega}$ 는 자연수에서 자연수로 가는 함수 전체다. $f,g\in\omega^{\omega}$ 에서 유한 개를 뺀 모든 $n$ 에 $f(n)\le g(n)$ 이면 $f\le^{\ast}g$ 로 쓴다. 족 $F$ 가 유계라는 것은 모든 $f\in F$ 에 대해 $f\le^{\ast}g$ 인 함수 $g$ 가 하나 있다는 뜻이다. 유계가 아닌 족의 최소 크기가 **유계 수(bounding number)** $\mathfrak b$ 이고, 모든 $g\in\omega^\omega$ 마다 $g\le^{\ast}f$ 인 $f$ 가 들어 있는 족의 최소 크기가 **지배 수(dominating number)** $\mathfrak d$ 다.

$n\ge k$ 이면 $n^k\le n^n$ 이므로 $n\mapsto n^n$ 은 족 $\lbrace n\mapsto n^k:k\in\omega\rbrace$ 의 모든 원소를 $\le^{\ast}$ 로 누른다. 이 족은 유계이고 $\mathfrak b$ 의 후보가 아니다.

# 성질

## Cichoń 도표

Cichoń 도표(Cichoń's diagram)의 화살표는 ZFC 에서 증명되는 부등식이고 방향이 작은 쪽에서 큰 쪽이다[^1][^2].

```mermaid
graph LR
  addN["add(N)"] --> addM["add(M)"] --> covM["cov(M)"] --> nonN["non(N)"] --> cofN["cof(N)"]
  covN["cov(N)"] --> nonM["non(M)"] --> cofM["cof(M)"] --> cofN
  addN --> covN
  addM --> b["b"] --> d["d"] --> cofM
  b --> nonM
  covM --> d
  aleph1["aleph_1"] --> addN
  cofN --> c["2^aleph_0"]
```

여기에 두 등식이 더 성립한다. 앞의 것은 Miller 와 Truss, 뒤의 것은 Fremlin 의 결과다[^2].

$$
\mathrm{add}(\mathcal M)=\min(\mathfrak b,\mathrm{cov}(\mathcal M)),\qquad \mathrm{cof}(\mathcal M)=\max(\mathfrak d,\mathrm{non}(\mathcal M))
$$

## 정의에서 나오는 부등식

$\mathrm{add}(\mathcal I)\le\mathrm{cov}(\mathcal I)\le\mathrm{cof}(\mathcal I)$ 와 $\mathrm{add}(\mathcal I)\le\mathrm{non}(\mathcal I)\le\mathrm{cof}(\mathcal I)$ 는 정의를 견주면 나온다. 덮는 족은 $\mathcal I$ 에 속하지 않는 합집합을 주므로 $\mathrm{add}$ 의 후보다. $\mathcal I$ 밖의 집합은 자기 한 점 집합들의 합집합이므로 $\mathrm{add}\le\mathrm{non}$ 이다. 공종족 $\lbrace C_\alpha\rbrace$ 가 있으면 한 점 집합마다 그것을 담는 $C_\alpha$ 가 있으므로 공종족이 덮는 족이고, 각 $C_\alpha$ 밖에서 점 $x_\alpha$ 를 하나씩 골라 모은 집합은 어떤 $C_\alpha$ 에도 담기지 않아 $\mathcal I$ 밖에 있다. 그래서 $\mathrm{cov}\le\mathrm{cof}$ 이고 $\mathrm{non}\le\mathrm{cof}$ 다.

측도와 범주를 잇는 부등식은 다르다. [측도-범주 분해](measure-category-decomposition.md)로 실직선을 영집합 $A$ 와 제1범주 집합 $B$ 의 합집합으로 쪼갤 수 있다. $X$ 가 제1범주가 아니면 평행이동 $\lbrace x+A\thinspace\colon\thinspace x\in X\rbrace$ 가 실직선을 덮는다. 어떤 $y$ 가 덮이지 않으면 $X$ 가 제1범주 집합 $y-B$ 안에 들기 때문이다. 그래서 $\mathrm{cov}(\mathcal N)\le\mathrm{non}(\mathcal M)$ 이고, 같은 논증으로 $\mathrm{cov}(\mathcal M)\le\mathrm{non}(\mathcal N)$ 이다[^2].

## 무모순성 결과

$\mathrm{cov}(\mathcal N)$ 과 $\mathrm{non}(\mathcal N)$ 사이에는 도표의 화살표가 없고, 실제로 두 값의 대소가 ZFC 에서 정해지지 않는다. 연속체 가설이 성립하는 모형에 [무작위 실수 강제법](random-real-forcing.md)의 곱측도 대수로 실수를 $\aleph_2$ 개 더하면 $\mathrm{cov}(\mathcal N)=\aleph_2$ 이고 $\mathrm{non}(\mathcal N)=\aleph_1$ 이다[^3]. Cohen 실수(Cohen real)를 같은 수만큼 더하면 두 값이 뒤바뀐다.

도표의 화살표와 두 등식에서 따라 나오는 관계와 어긋나지 않게 각 불변량에 $\aleph_1$ 이나 $\aleph_2$ 를 배정하면, 그 배정은 모두 ZFC 와 무모순이다[^4].

# 활용

- 강제법의 분류: 어떤 강제법이 어느 불변량을 키우는지가 그 강제법의 성질을 요약한다. 무작위 실수는 $\mathrm{cov}(\mathcal N)$ 을, Cohen 실수는 $\mathrm{cov}(\mathcal M)$ 을 키운다.
- [Martin 의 공리](martins-axiom.md)(Martin's axiom)는 도표의 불변량을 $\aleph_1$ 자리 하나를 빼고 모두 $2^{\aleph_0}$ 으로 만든다. 불변량 사이의 차이를 보려면 이 공리를 버려야 한다.
- 도표의 대칭: 같은 아이디얼 안에서 add 와 cof, cov 와 non 이 서로 쌍대인 자리에 놓인다[^2]. 측도와 범주는 도표에서 대칭이 아니고, 연속체 가설 아래에서만 [Erdős–Sierpiński 쌍대성](erdos-sierpinski-duality.md)으로 두 아이디얼이 맞바뀐다[^4].

[^1]: Tomek Bartoszyński, Haim Judah, *Set Theory: On the Structure of the Real Line*, A K Peters (1995), ISBN 978-1-56881-044-7.
[^2]: T. Bartoszyński, "Invariants of Measure and Category", Handbook of Set Theory 의 한 장, arXiv:math/9910015, 2 절, 정리 3.11, 정리 3.16, 정리 4.8, 정리 4.9.
[^3]: J. Brendle, Bogotá 강의노트, 정리 2.17, https://mathematics.hamburg/home/khomskii/ST2013/bogotalecture.pdf
[^4]: M. Goldstern, J. Kellner, S. Shelah, "Cichoń's maximum", arXiv:1708.03691, 서론.

# 연관 문서

## 선수지식

- [무작위 실수 강제법](random-real-forcing.md)

## 더 알아보기

- [Erdős–Sierpiński 쌍대성](erdos-sierpinski-duality.md)
- [Tukey 순서](tukey-order.md)
- [슬랄롬](slaloms.md)

#set_theory #measure_theory #logic
