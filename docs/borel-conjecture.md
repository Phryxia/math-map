# Borel 추측

# 개요

**Borel 추측(Borel conjecture)** 은 아무리 빨리 줄어드는 길이의 구간들로도 덮이는 [실수](real-numbers.md) 집합이 셀 수 있는 집합뿐이라는 명제다. 셀 수 있는 집합은 점마다 구간 하나를 배정하면 어떤 길이의 열로도 덮이지만, Lebesgue [측도](measure.md)가 $0$ 인 집합 가운데에도 빨리 줄어드는 열로는 덮이지 않는 것이 있다. 셀 수 없으면서 모든 열로 덮이는 집합이 있는지는 [ZFC 공리계](zfc-axioms.md)(Zermelo–Fraenkel with choice)에서 정해지지 않고, [연속체 가설](continuum-hypothesis.md)을 더하면 있고 Laver 가 만든 모형에서는 없다.

# 직관

ZFC 만으로 만들 수 있는 [강 측도 영집합](strong-measure-zero.md)의 예는 가산 집합뿐이다. 가산 집합은 점마다 구간 하나를 배정하면 덮이므로 어떤 열을 주어도 강 측도 영집합이다. 반대쪽에서 [Cantor 집합](cantor-set.md)은 측도가 $0$ 이지만 강 측도 영집합이 아니다. $\varepsilon\_n\lt 3^{-(n+1)}$ 이면 길이 $\varepsilon\_n$ 인 구간은 Cantor 집합을 만드는 $n+1$ 단계의 구간 가운데 하나만 만나므로, 단계마다 $I\_n$ 이 만나지 않는 쪽을 골라 내려가면 덮이지 않는 점이 남는다. 그러면 비가산이면서 강 측도 영집합인 것이 있는지 묻게 된다.

연속체 가설을 쓰면 만들 수 있다. 제1범주 집합(meager set)은 모두 어떤 제1범주 $F_\sigma$ 집합에 들고, 연속체 가설 아래에서 제1범주 $F_\sigma$ 집합은 $\aleph_1$ 개다. 그것들을 길이 $\omega_1$ 로 줄 세우고, 단계마다 앞서 나온 가산 개의 제1범주 $F_\sigma$ 집합과 앞서 고른 점들을 피해 점을 하나 고른다. 가산 개의 제1범주 집합의 합집합은 [Baire 범주 정리](baire-category.md)로 실수 전체가 아니므로 점을 늘 고를 수 있다. 이렇게 얻은 집합이 [Luzin 집합과 Sierpiński 집합](luzin-sierpinski-sets.md)에서 말하는 Luzin 집합이고, 성질 절에서 보듯 강 측도 영집합이다. 연속체가 $\aleph_1$ 보다 크면 이 구성이 통한다는 보장이 없다.

# 정의

Borel 추측(Borel conjecture, BC)은 다음 명제다. Borel 이 1919 년에 제기했다[^2].

> $X\subseteq\mathbb R$ 이 강 측도 영집합이면 $X$ 는 가산이다.

유리수 집합은 강 측도 영집합이고 가산이므로 결론을 만족한다. Cantor 집합은 비가산이지만 강 측도 영집합이 아니어서 가정에 들지 않는다. BC 의 반례는 비가산인 강 측도 영집합이고, 연속체 가설 아래에서 직관 절의 Luzin 집합이 그런 예다.

# 성질

## 두 아이디얼

부분집합과 가산 합집합에 닫힌 집합족을 σ 아이디얼(σ-ideal)이라 한다. 강 측도 영집합 전체는 σ 아이디얼 $\mathcal{SN}$ 을 이루고 가산 집합 전체도 $\sigma$ 아이디얼을 이룬다. 가산 집합은 언제나 강 측도 영집합이므로 BC 는 두 아이디얼이 같다는 진술이다[^1].

## 연속체 가설 아래에서의 반례

연속체 가설은 BC 의 부정을 함의한다. Sierpiński 가 1928 년에 이것을 보였다[^4].

연속체 가설 아래에서 직관 절의 Luzin 집합 $L$ 이 있다. 모든 Luzin 집합, 곧 모든 제1범주 집합과 가산 개의 점에서만 만나는 비가산 집합은 강 측도 영집합이다. 양수열 $(\varepsilon\_n)$ 이 주어지면 유리수를 $q_0,q_1,\dots$ 로 늘어놓고 $q_n$ 을 길이 $\varepsilon\_{2n}$ 인 열린 구간으로 덮는다. 이 구간들의 합집합은 조밀한 열린집합이어서 그 여집합은 제1범주이므로, $L$ 의 점 가운데 덮이지 않은 것은 가산 개다. 그 점들을 길이 $\varepsilon\_{2n+1}$ 인 구간으로 덮으면 $L$ 전체가 덮인다.

## Laver 모형에서의 무모순성

ZFC 가 무모순이면 ZFC $+$ BC 도 무모순이다[^3]. Laver 가 [강제법](forcing.md)으로 BC 가 성립하는 모형을 만들어 증명했다.

증명의 요지는 반례를 하나씩 없애는 반복이다. [Laver 강제법](laver-forcing.md)은 실수 하나를 더해 바탕 모형의 비가산 집합이 새 모형에서 강 측도 영집합이 아니게 만든다. 연속체 가설이 성립하는 모형에서 이것을 가산지지(countable support)로 $\omega_2$ 번 반복한다.

강 측도 영집합의 부분집합은 강 측도 영집합이므로, 최종 모형에서 크기 $\aleph_1$ 인 집합만 강 측도 영집합이 아님을 보이면 된다. 크기 $\aleph_1$ 인 실수 집합은 어느 중간 단계의 모형에 이미 들어 있다. 그 다음 단계의 Laver 실수가 그 집합을 강 측도 영집합이 아니게 만들고, 남은 반복은 이 성질을 보존한다[^3]. 가산지지 반복이 $\aleph_1$ 을 보존하므로 "비가산" 의 뜻이 단계마다 바뀌지 않고, 최종 모형에서 $2^{\aleph_0}=\aleph_2$ 다.

BC 가 연속체 가설을 반증하므로 이 모형에서 연속체는 $\aleph_1$ 보다 크다.

## 기수 불변량과의 관계

$\mathcal{SN}$ 의 균등성(uniformity) $\mathrm{non}(\mathcal{SN})$ 은 강 측도 영집합이 아닌 집합의 최소 크기다. ZFC 에서 다음이 성립한다[^5].

$$
\mathrm{cov}(\mathcal M)\le\mathrm{non}(\mathcal{SN})\le\mathrm{non}(\mathcal N)
$$

여기서 $\mathcal M$ 과 $\mathcal N$ 은 제1범주 집합과 측도 $0$ 집합의 아이디얼이고, cov 와 non 은 [기수 불변량](cardinal-characteristics.md)에서 정의한다. BC 가 성립하면 크기 $\aleph_1$ 인 모든 집합이 강 측도 영집합이 아니므로 $\mathrm{non}(\mathcal{SN})=\aleph_1$ 이다. 거꾸로는 성립하지 않는다. 연속체 가설 아래에서 $\mathrm{non}(\mathcal{SN})\le 2^{\aleph_0}=\aleph_1$ 이지만 BC 는 거짓이다.

# 활용

- 강제법 반복의 보존 논법에서 표준 예로 쓰인다. Laver 의 증명은 실수를 더하는 강제법을 가산지지로 반복한 첫 예이고, Shelah 는 뒤에 이 방법을 바탕으로 proper 강제법을 도입했다[^6].
- 강 측도 영집합의 덧셈 특징인 [Galvin–Mycielski–Solovay 정리](galvin-mycielski-solovay.md)는 모든 제1범주 집합 $M$ 에 대해 $X+M\neq\mathbb R$ 이라는 것이다. 이 특징은 측도를 쓰지 않고 평행이동과 제1범주만 써서 BC 를 다시 적게 해 준다.

[^1]: T. Bartoszyński, H. Judah, *Set Theory: On the Structure of the Real Line*, A K Peters, 1995, ISBN 978-1-56881-044-7, 8 장.
[^2]: É. Borel, *Sur la classification des ensembles de mesure nulle*, Bull. Soc. Math. France **47** (1919), 97–125, https://eudml.org/doc/86398
[^3]: R. Laver, *On the consistency of Borel's conjecture*, Acta Math. **137** (1976), 151–169, DOI 10.1007/BF02392416.
[^4]: "Strong measure zero set", Wikipedia, https://en.wikipedia.org/wiki/Strong_measure_zero_set
[^5]: arXiv:1902.01508. 이 부등식을 Miller 의 결과로 인용한다.
[^6]: "Richard Laver", Wikipedia, https://en.wikipedia.org/wiki/Richard_Laver

# 연관 문서

## 선수지식

- [강 측도 영집합](strong-measure-zero.md)
- [반복 강제법](iterated-forcing.md)
- [Laver 강제법](laver-forcing.md)

## 더 알아보기

아직 연결한 문서가 없다.

#set_theory #measure_theory #logic
