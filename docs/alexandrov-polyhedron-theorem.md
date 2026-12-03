# Alexandrov 다면체 정리

# 개요

**Alexandrov 다면체 정리(Alexandrov's theorem on convex polyhedra)** 는 다각형 종이 조각을 변끼리 붙여 만든 닫힌 곡면이 언제 볼록 다면체의 겉면으로 접히는지를 정하는 정리다. 정육면체의 전개도를 가위로 오려 다른 방식으로 변을 붙이면, 정육면체가 아닌 볼록 다면체가 나올 수도 있고 볼록하게 접히지 않을 수도 있다.

이 정리는 붙인 곡면의 각 점에서 모이는 각의 합만 보고 답한다. 합이 모든 점에서 $2\pi$ 이하이면 볼록 다면체가 하나 있고, 그 다면체는 하나뿐이다.

# 직관

정육면체의 한 꼭짓점에는 정사각형의 직각 세 개가 모여 각의 합이 $3\pi/2$ 다. 평면에서는 한 점 둘레의 각이 $2\pi$ 이므로 $\pi/2$ 가 모자라고, 이 모자람 때문에 꼭짓점이 뾰족하게 솟는다. 모서리 위의 점에는 두 면의 평각 두 개가 모여 합이 $2\pi$ 이고, 그 점에서는 곡면이 평평하다.

합이 $2\pi$ 를 넘는 점이 있으면 볼록하게 접을 수 없다. 정사각형 다섯 장을 한 꼭짓점에 모으면 합이 $5\pi/2$ 가 되어, 그 점 근처를 펼치려면 주름이 생기고 볼록한 꼭짓점이 되지 않는다.

정육면체 전개도의 변을 처음과 다르게 짝지어 붙여도 모든 점에서 합이 $2\pi$ 이하이면, 이 정리는 그 붙이기가 어떤 볼록 다면체의 겉면이라고 보장한다. 그 다면체의 모서리는 전개도에 그은 선과 같을 필요가 없다.

# 정의

## 다각형 붙이기

유한 개의 볼록 다각형의 변을 길이가 같은 것끼리 짝지어 붙여, 결과가 구면과 위상동형인 곡면이 되게 한 것을 **다각형 붙이기(polygon gluing)** 라 한다. 정육면체 전개도에서 정사각형 여섯 장의 변을 정육면체처럼 짝지은 것이 그 예다.

## 각 결손

붙인 곡면의 점 $x$ 에 모이는 다각형 각의 합을 $\theta(x)$ 라 할 때, $2\pi-\theta(x)$ 를 $x$ 의 **각 결손(angle defect)** 이라 한다. 다각형 안의 점과 변 위의 점은 결손이 $0$ 이고, 결손이 $0$ 이 아닌 점은 다각형의 꼭짓점이 붙은 자리뿐이다.

정육면체의 꼭짓점의 결손은 $\pi/2$ 다.

# 성질

## Alexandrov 다면체 정리

정리. 다각형 붙이기의 모든 점에서 각 결손이 $0$ 이상이면, 그 곡면과 등거리인 볼록 다면체의 겉면이 있다. 볼록 다면체에는 평면 다각형을 앞뒤로 두 겹 붙인 것도 포함한다. 그 다면체는 합동인 것을 빼면 하나뿐이다[^1].

다면체의 모서리는 붙이기에서 정해지지 않고, 정리의 결론으로 나온다. 같은 종이 조각을 다르게 붙이면 다른 다면체가 나온다.

## 유일성과 Cauchy 강성 정리

유일성은 [Cauchy 강성 정리](cauchy-rigidity-theorem.md)에서 나온다. 같은 붙이기에서 나온 두 다면체의 모서리를 겹쳐 그려 곡면을 더 잘게 나누면, 두 다면체는 대응하는 면이 합동인 볼록 다면체가 되어 합동이다.

## 결손의 합

정리. 볼록 다면체의 꼭짓점에서 각 결손을 모두 더하면 $4\pi$ 다.

정육면체에서는 꼭짓점 $8$ 개에서 $\pi/2$ 씩이라 합이 $4\pi$ 다. 이것은 Descartes 의 결손 정리(Descartes' theorem on total angular defect)이고, 곡면의 곡률을 적분하면 $2\pi$ 곱하기 [Euler 지표](euler-characteristic.md)가 된다는 [Gauss–Bonnet 정리](gauss-bonnet.md)의 다면체판이다.

## 존재의 증명

Alexandrov 의 증명은 꼭짓점이 $n$ 개인 붙이기 전체의 공간과 꼭짓점이 $n$ 개인 볼록 다면체 전체의 공간이 같은 차원의 다양체이고, 다면체를 붙이기로 보내는 사상이 단사이고 열린 사상이라는 것을 보인다. 이 증명은 다면체를 구하는 방법을 주지 않는다. Bobenko 와 Izmestiev 는 변분 원리로 다면체를 계산하는 증명을 내놓았다[^2].

# 활용

- 전개도와 접기. 하나의 전개도를 서로 다른 붙이기로 접어 얻는 볼록 다면체를 찾는 문제에서, 각 붙이기가 다면체가 되는지는 결손의 부호만 보고 판정한다[^3].
- [Cauchy 강성 정리](cauchy-rigidity-theorem.md)의 강화. Cauchy 정리는 면과 붙이는 방식이 모두 같은 두 다면체가 합동이라고 하고, 이 정리는 겉면의 거리만 같아도 합동이라고 한다.

[^1]: A. D. Alexandrov, *Convex Polyhedra*, Springer Monographs in Mathematics, Springer, 2005 (러시아어 원본 1950).
[^2]: A. I. Bobenko, I. Izmestiev, "Alexandrov's theorem, weighted Delaunay triangulations, and mixed volumes", *Annales de l'Institut Fourier* 58 (2008), 447–505.
[^3]: E. D. Demaine, J. O'Rourke, *Geometric Folding Algorithms: Linkages, Origami, Polyhedra*, Cambridge University Press, 2007, III 부.

# 연관 문서

## 선수지식

- [Cauchy 강성 정리](cauchy-rigidity-theorem.md)

## 더 알아보기

아직 연결한 문서가 없다.

#optimization #differential_geometry #combinatorics
