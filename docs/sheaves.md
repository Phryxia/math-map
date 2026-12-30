# 층

# 개요

**층(sheaf)** 은 [위상 공간](topology.md)의 열린집합마다 함수 같은 데이터를 두고, 조각마다 주어진 데이터가 겹치는 곳에서 일치하면 하나로 이어지도록 한 구조다. 연속함수는 공간을 덮는 조각마다 연속이면 전체에서 연속이므로 조각의 정보로 전체가 정해지지만, 실직선 위의 $f(x)=x$ 는 길이 $2$ 인 구간마다 유계인데도 전체에서 유계가 아니다. 층은 연속함수처럼 조각에서 전체로 이어지는 데이터만 모아, 국소적인 정보에서 전체의 정보를 얻는 계산과 그 계산이 막히는 정도를 다룬다.

# 직관

공간 위 함수의 성질 가운데 어떤 것이 한 점 주위만 보아 판정되는지 묻는다. [연속성](continuity.md)은 함수가 각 점의 어떤 이웃에서 연속이면 전체에서 연속이므로 그렇다. 열린집합 $U$ 를 $U_1, U_2$ 로 덮고 각각에서 연속함수 $f_1, f_2$ 를 주되 $U_1 \cap U_2$ 에서 두 값이 같다고 하면, $U$ 위에서 $f(x) = f_i(x)$ 로 정의한 함수가 잘 정의되고 연속성이 국소적이므로 연속이다. 유계성은 다른데, $U = (0,1)$ 을 구간 $(1/n, 1)$ 들로 덮으면 $1/x$ 는 각 조각에서 유계이고 겹치는 부분에서 서로 같지만 붙여 놓은 함수는 $U$ 전체에서 유계가 아니다.

열린집합마다 그 위의 유계 연속함수를 대응시키는 규칙은 조각을 붙이는 데 실패하고, 붙이기를 공리로 요구한 것이 층이다. 붙이기가 되어도 전역 데이터가 없을 수 있다. 원 위에서 각 점의 이웃마다 편각을 연속으로 고를 수 있지만, 한 바퀴 돌면 값이 $2\pi$ 만큼 어긋나므로 원 전체에서 연속인 편각 함수는 없다. 국소적으로 있는 것이 전역적으로 없는 이 차이가 [층 코호몰로지](sheaf-cohomology.md)가 세는 양이다.

# 정의

## 전층

위상 공간 $X$ 의 열린집합과 포함관계로 만든 [범주](category.md)를 $\mathrm{Op}(X)$ 라 한다. $X$ 위의 **전층(presheaf)** 은 반변 [함자](functors.md) $\mathcal F : \mathrm{Op}(X)^{\mathrm{op}} \to \mathbf{Set}$ 이다.

$V \subseteq U$ 에 대응하는 사상을 **제한사상(restriction map)** 이라 하고 $s \in \mathcal F(U)$ 의 상을 $s\vert_V$ 로 쓴다. $\mathcal F(U)$ 의 원소를 $U$ 위의 **단면(section)** 이라 한다. 값이 아벨군이나 환이면 그 범주로 가는 함자를 본다.

$X=\mathbb R$ 에서 $\mathcal C(U)$ 를 $U$ 위의 연속함수 전체, $\mathcal B(U)$ 를 $U$ 위의 유계 연속함수 전체로 두고 제한사상을 함수의 정의역 제한으로 두면 둘 다 전층이다.

## 층

전층 $\mathcal F$ 가 **층** 이라는 것은 열린집합 $U$ 의 모든 열린 덮개 $\lbrace U_i\rbrace$ 에 대해 다음 두 조건이 성립한다는 뜻이다[^1].

- 국소성(locality): $s, t \in \mathcal F(U)$ 가 모든 $i$ 에서 $s\vert_{U_i} = t\vert_{U_i}$ 이면 $s = t$ 다.
- 붙이기(gluing): $s_i \in \mathcal F(U_i)$ 들이 $s_i\vert_{U_i \cap U_j} = s_j\vert_{U_i \cap U_j}$ 를 만족하면 모든 $i$ 에서 $s\vert_{U_i} = s_i$ 인 $s \in \mathcal F(U)$ 가 존재한다.

직관 절에서 본 대로 $\mathcal C$ 는 층이다. $\mathcal B$ 는 붙이기를 만족하지 않는다. $(0,1)$ 을 구간 $(1/n,1)$ 들로 덮고 각 조각에 $1/x$ 를 주면 겹치는 부분에서 일치하지만 이들을 붙인 함수는 $\mathcal B((0,1))$ 에 없다.

## 줄기

점 $x$ 의 **줄기(stalk)** 는 다음 쌍대극한이다.

$$
\mathcal F_x \thinspace=\thinspace \mathop{\mathrm{colim}} \mathcal F(U)
$$

쌍대극한은 $x$ 를 포함하는 열린집합 $U$ 전체에 걸친다. 줄기의 원소는 $x$ 의 어떤 이웃 위의 단면이고, 더 작은 이웃에서 일치하는 두 단면을 같은 것으로 본다. 이 동치류를 **씨눈(germ)** 이라 한다.

연속함수의 층 $\mathcal C$ 에서 $\max(x,0)$ 과 $x$ 는 $(0,2)$ 에서 일치하므로 $x=1$ 에서 같은 씨눈을 준다. $x=0$ 의 어떤 이웃에서도 일치하지 않으므로 $x=0$ 에서는 다른 씨눈이다.

# 성질

## 붙이기의 유일성

국소성과 붙이기를 합치면 붙이는 $s$ 가 유일하다. 공집합의 덮개를 빈 덮개로 잡으면 $\mathcal F(\varnothing)$ 이 한 점임이 유도된다.

## 층화

포함 함자 $\mathbf{Sh}(X) \to \mathbf{PSh}(X)$ 는 왼쪽 수반을 갖는다. 이 왼쪽 수반 $\mathcal F \mapsto \mathcal F^{+}$ 를 **층화(sheafification)** 라 한다.

$\mathcal F^{+}(U)$ 를 줄기들의 합집합으로 가는 함수 가운데 국소적으로 $\mathcal F$ 의 단면에서 오는 것으로 정의하면 층이 되고, [수반](adjunctions.md)의 보편성질을 만족한다. 줄기는 층화로 바뀌지 않으므로, 모든 점에서 $\mathcal F^{+}$ 의 줄기는 $\mathcal F$ 의 줄기와 같다.

유계 연속함수의 전층을 층화하면 국소 유계 연속함수의 층, 곧 연속함수의 층이 된다.

## 줄기의 동형 판정

층 사상 $\varphi : \mathcal F \to \mathcal G$ 가 동형일 필요충분조건은 모든 점 $x$ 에서 줄기 사이의 사상 $\varphi_x$ 가 동형이라는 것이다.

단사성은 국소성 공리에서, 전사성은 붙이기 공리에서 나온다. 각 점 주위에서 원상을 잡고 겹치는 부분에서 일치함을 국소성으로 확인한 뒤 붙인다.

전층에서는 이 성질이 성립하지 않는다. 층 사상이 전사인지는 $\mathcal F(U) \to \mathcal G(U)$ 가 전사인지가 아니라 줄기에서 전사인지로 판정한다.

## 전역 단면의 왼쪽 완전성

아벨군 값 층의 짧은 [완전열](exact-sequences.md) $0 \to \mathcal F' \to \mathcal F \to \mathcal F'' \to 0$ 에 대해 다음 열이 완전하다.

$$
0 \to \mathcal F'(X) \to \mathcal F(X) \to \mathcal F''(X)
$$

마지막 사상은 전사가 아닐 수 있다. 오른쪽 끝에서 완전성이 깨지는 정도를 재는 [유도 함자](derived-functors.md)가 층 코호몰로지이고, $H^1$ 의 원소가 국소 단면을 전역으로 붙이지 못하게 하는 장애에 대응한다.

복소다양체 위의 지수열(exponential sequence) $0 \to \mathbb Z \to \mathcal O \to \mathcal O^{\ast} \to 0$ 이 이 현상의 표준 예다. 국소적으로 로그를 잡을 수 있지만 전역 로그는 없고, 그 차이가 $H^1(X, \mathbb Z)$ 에 나타난다.

# 활용

- 복소해석과 대수기하에서 공간 위의 함수를 다루는 주된 방법이다. [정칙함수](holomorphic-functions.md)의 층과 그 위 가군층으로 다양체와 스킴의 성질을 서술한다.
- [de Rham 코호몰로지](de-rham-cohomology.md)와 특이 코호몰로지가 같다는 것을 층의 분해로 증명한다. 상수층을 [미분형식](differential-forms.md)의 층으로 분해하면 [Poincaré 보조정리](poincare-lemma.md)가 그 분해의 완전성을 준다.
- 사이트(site) 위의 층 범주가 Grothendieck [토포스](topos-theory.md)다[^2]. 열린집합의 덮개 대신 사상족을 덮개로 삼으면 에탈 위상(étale topology)이 되고, 그 위의 층 코호몰로지가 Weil 추측의 증명에 쓰인다.
- 국소 데이터를 모아 전역 대상을 만드는 구성 전반에 쓰인다. 다발의 단면, 국소계, 미분작용소의 해가 모두 층의 단면으로 기술된다.

[^1]: R. Hartshorne, *Algebraic Geometry*, Graduate Texts in Mathematics 52, Springer (1977), Ch. II §1. 전층과 층의 정의, 층화, 줄기의 성질이 이 절에 있다.

[^2]: S. Mac Lane and I. Moerdijk, *Sheaves in Geometry and Logic: A First Introduction to Topos Theory*, Springer (1992), Ch. II. 사이트 위의 층과 Grothendieck 토포스를 다룬다.

# 연관 문서

## 선수지식

- [위상 공간](topology.md)
- [함자](functors.md)

## 더 알아보기

- [층 코호몰로지](sheaf-cohomology.md)
- [Grothendieck 위상](grothendieck-topologies.md)
- [토포스](topos-theory.md)
- [강체해석공간](rigid-analytic-spaces.md)

#category_theory #topology #algebraic_topology
